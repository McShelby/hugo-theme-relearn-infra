// Reads the version a font declares about itself, out of its `head` and `name`
// tables. Shared by `npm run fontversion` and by the vendor tool, which checks
// what a font download holds before it vendors it.
//
// No font library. A WOFF2 stores its tables as a single Brotli stream, which
// Node decompresses on its own, and `head` and `name` are never transformed -
// only `glyf` and `loca` are - so locating them by accumulated length is
// enough. A bare TTF or OTF is simpler still.

import zlib from 'zlib';

// The WOFF2 specification's fixed table-tag table; a directory entry stores an
// index into it. Comma-separated, because three of the tags are padded to four
// characters with a trailing space and splitting on whitespace would silently
// shift every index past them.
const KNOWN_TAGS = 'cmap,head,hhea,hmtx,maxp,name,OS/2,post,cvt ,fpgm,glyf,loca,prep,CFF ,VORG,EBDT,EBLC,gasp,hdmx,kern,LTSH,PCLT,VDMX,vhea,vmtx,BASE,GDEF,GPOS,GSUB,EBSC,JSTF,MATH,CBDT,CBLC,COLR,CPAL,SVG ,sbix,acnt,avar,bdat,bloc,bsln,cvar,fdsc,feat,fmtx,fvar,gvar,hsty,just,lcar,mort,morx,opbd,prop,trak,Zapf,Silf,Glat,Gloc,Feat,Sill'.split(',');

/** A refusal about one file, as opposed to a defect in this tool. */
export class Unreadable extends Error {}

/**
 * A variable-length integer, most significant group first, seven bits a byte.
 *
 * Returns the value and the position after it, because every caller needs
 * both and the directory is parsed by walking forward through them.
 */
function readBase128(buf, pos) {
  let value = 0;
  for (let i = 0; i < 5; i++) {
    if (pos >= buf.length) {
      throw new Unreadable('truncated table directory');
    }
    const byte = buf[pos++];
    value = value * 128 + (byte & 0x7f);
    if (!(byte & 0x80)) {
      return [value, pos];
    }
  }
  throw new Unreadable('malformed UIntBase128');
}

/** The tables of a bare TTF or OTF, by tag. */
function sfntTables(buf) {
  const numTables = buf.readUInt16BE(4);
  const at = {};
  for (let i = 0; i < numTables; i++) {
    const record = 12 + i * 16;
    const tag = buf.toString('ascii', record, record + 4);
    const offset = buf.readUInt32BE(record + 8);
    const length = buf.readUInt32BE(record + 12);
    at[tag] = buf.subarray(offset, offset + length);
  }
  return at;
}

/**
 * The tables of a WOFF2, by tag.
 *
 * The directory is uncompressed and gives each table's length in the stream;
 * the tables themselves follow, concatenated in directory order with no
 * padding, as one Brotli stream. A transform length is present only when a
 * transform was applied, and `glyf`/`loca` invert the convention - for those
 * two, version 3 is the one that means "not transformed".
 */
function woff2Tables(buf) {
  const numTables = buf.readUInt16BE(12);
  const compressedSize = buf.readUInt32BE(20);

  let pos = 48;
  const entries = [];
  for (let i = 0; i < numTables; i++) {
    const flags = buf[pos++];
    const index = flags & 0x3f;
    const transform = (flags >> 6) & 0x03;

    let tag;
    if (index === 63) {
      tag = buf.toString('ascii', pos, pos + 4);
      pos += 4;
    } else {
      tag = KNOWN_TAGS[index];
    }

    let length;
    [length, pos] = readBase128(buf, pos);
    const transformed = tag === 'glyf' || tag === 'loca' ? transform !== 3 : transform !== 0;
    if (transformed) {
      [length, pos] = readBase128(buf, pos);
    }
    entries.push({ tag, length });
  }

  let stream;
  try {
    stream = zlib.brotliDecompressSync(buf.subarray(pos, pos + compressedSize));
  } catch {
    throw new Unreadable('the compressed table stream did not decompress');
  }

  const at = {};
  let offset = 0;
  for (const entry of entries) {
    at[entry.tag] = stream.subarray(offset, offset + entry.length);
    offset += entry.length;
  }
  return at;
}

/** The tables of a WOFF2, TTF or OTF held in a buffer, by tag. */
export function tablesOf(buf) {
  if (buf.length < 48) {
    throw new Unreadable('too short to be a font');
  }
  const signature = buf.toString('ascii', 0, 4);
  if (signature === 'wOF2') {
    return woff2Tables(buf);
  }
  if (signature === 'wOFF') {
    throw new Unreadable('WOFF 1 is not read here; nothing in the theme is vendored as one');
  }
  if (signature === 'OTTO' || signature === 'true' || buf.readUInt32BE(0) === 0x00010000) {
    return sfntTables(buf);
  }
  throw new Unreadable(`unrecognised signature ${JSON.stringify(signature)}`);
}

/**
 * `head.fontRevision`, the version as a number.
 *
 * A 16.16 fixed-point value, which is why it is printed to three decimals: a
 * font numbered 3.200 is not 3.2 to anyone who reads its release notes.
 */
export function fontRevision(head) {
  if (!head || head.length < 8) {
    return null;
  }
  return (head.readUInt32BE(4) / 65536).toFixed(3);
}

/** The `name` table's version string, which carries what built it too. */
export function nameVersion(name) {
  if (!name || name.length < 6) {
    return null;
  }
  const count = name.readUInt16BE(2);
  const storage = name.readUInt16BE(4);

  for (let i = 0; i < count; i++) {
    const record = 6 + i * 12;
    if (record + 12 > name.length) {
      return null;
    }
    if (name.readUInt16BE(record + 6) !== 5) {
      continue;
    }
    const platform = name.readUInt16BE(record);
    const length = name.readUInt16BE(record + 8);
    const offset = storage + name.readUInt16BE(record + 10);
    const bytes = name.subarray(offset, offset + length);

    // Macintosh records are single-byte; the Unicode and Windows platforms
    // are both UTF-16BE. Copied before swapping, because these buffers are
    // views onto the decompressed stream and swapping is in place.
    if (platform === 1) {
      return bytes.toString('latin1');
    }
    return bytes.length % 2 ? null : Buffer.from(bytes).swap16().toString('utf16le');
  }
  return null;
}
