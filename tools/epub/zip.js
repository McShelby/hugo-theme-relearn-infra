// Writes a ZIP file, as far as an EPUB needs one.

import zlib from 'zlib';

/** The ZIP of the entries, each a name, its data and whether to leave it uncompressed. */
export function zip(entries) {
  const files = [];
  const directory = [];
  let offset = 0;
  for (const { name, data, stored = false } of entries) {
    const raw = Buffer.from(data);
    const body = stored ? raw : zlib.deflateRawSync(raw, { level: 9 });
    const path = Buffer.from(name, 'utf8');

    // what the header in front of a file and its entry in the directory share
    const common = Buffer.alloc(26);
    common.writeUInt16LE(20, 0); // version needed
    common.writeUInt16LE(0x0800, 2); // names are UTF-8
    common.writeUInt16LE(stored ? 0 : 8, 4);
    common.writeUInt16LE(0, 6); // time
    common.writeUInt16LE(0x21, 8); // date, the earliest there is
    common.writeUInt32LE(zlib.crc32(raw), 10);
    common.writeUInt32LE(body.length, 14);
    common.writeUInt32LE(raw.length, 18);
    common.writeUInt16LE(path.length, 22);

    files.push(Buffer.from('PK\x03\x04', 'latin1'), common, path, body);

    const rest = Buffer.alloc(14);
    rest.writeUInt32LE(offset, 10);
    directory.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), common, rest, path);
    offset += 4 + common.length + path.length + body.length;
  }

  const listing = Buffer.concat(directory);
  const end = Buffer.alloc(22);
  end.write('PK\x05\x06', 0, 'latin1');
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(listing.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...files, listing, end]);
}
