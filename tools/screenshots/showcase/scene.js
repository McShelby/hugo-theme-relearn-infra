// A product photo of the theme on a laptop, a tablet and a phone in front of a
// plastered wall with plants, rendered in 3D. Everything in it is made here in
// code, so the repository holds all it takes to make the picture again.
//
// The screens are read from /screens/<device>.png. The size of the picture is
// given by the `width` and `height` query parameters. When the picture is
// done, `window.showcase` is `done`, or the error that stopped it.
//
// Lengths are in centimeters.

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const params = new URLSearchParams(location.search);
const WIDTH = Number(params.get('width') ?? 2560);
const HEIGHT = Number(params.get('height') ?? 1280);

// The same picture on every run: all randomness comes from a fixed seed
function random(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const between = (rng, a, b) => a + (b - a) * rng();

function canvasTexture(width, height, draw, srgb = true) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  if (srgb) {
    texture.colorSpace = THREE.SRGBColorSpace;
  }
  texture.anisotropy = 8;
  return texture;
}

// ---------------------------------------------------------------------------
// Materials

// The grain of a troweled wall: a coarse and a fine noise over each other
function plaster() {
  const rng = random(7);
  const texture = canvasTexture(
    512,
    512,
    (ctx, w, h) => {
      const cell = 8;
      const cols = w / cell + 1;
      const coarse = new Float32Array(cols * (h / cell + 1)).map(() => rng());
      const img = ctx.createImageData(w, h);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const v = 128 + 120 * (0.6 * coarse[Math.floor(y / cell) * cols + Math.floor(x / cell)] + 0.4 * rng() - 0.5);
          const i = (y * w + x) * 4;
          img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
          img.data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    },
    false
  );
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(8, 4);
  return texture;
}

// A leaf, lighter along its midrib and its veins, darker towards its rim
function leafTexture() {
  return canvasTexture(256, 512, (ctx, w, h) => {
    const across = ctx.createLinearGradient(0, 0, w, 0);
    across.addColorStop(0, '#4f7d36');
    across.addColorStop(0.4, '#64953f');
    across.addColorStop(0.5, '#73a34a');
    across.addColorStop(0.6, '#64953f');
    across.addColorStop(1, '#4f7d36');
    ctx.fillStyle = across;
    ctx.fillRect(0, 0, w, h);
    const along = ctx.createLinearGradient(0, 0, 0, h);
    along.addColorStop(0, 'rgba(10,30,5,0.3)');
    along.addColorStop(0.5, 'rgba(0,0,0,0)');
    along.addColorStop(1, 'rgba(120,170,70,0.12)');
    ctx.fillStyle = along;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(160,200,120,0.5)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(150,195,110,0.28)';
    for (let i = 1; i < 7; i++) {
      const y = (h * i) / 7;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(w / 2, y);
        ctx.quadraticCurveTo(w / 2 + side * w * 0.2, y + h * 0.04, w / 2 + side * w * 0.42, y + h * 0.13);
        ctx.stroke();
      }
    }
  });
}

const aluminium = new THREE.MeshPhysicalMaterial({ color: 0xd2d4d7, metalness: 1, roughness: 0.38 });
const graphite = new THREE.MeshPhysicalMaterial({ color: 0x4a4b4f, metalness: 1, roughness: 0.42 });
const glass = new THREE.MeshPhysicalMaterial({ color: 0x050506, metalness: 0, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.04 });
const rubber = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.9 });
// black keys in their well, cut into the deck
const keys = new THREE.MeshStandardMaterial({
  map: canvasTexture(1100, 460, (ctx, w, h) => {
    ctx.fillStyle = '#2a2b2e';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0e0e10';
    const rows = [14, 14, 13, 12, 11, 10];
    const pitch = w / 14.6;
    rows.forEach((count, r) => {
      const y = 8 + (r * (h - 16)) / rows.length;
      const height = r == 0 ? pitch * 0.45 : pitch * 0.86;
      const width = (w - 16 - (count - 1) * 7) / count;
      for (let i = 0; i < count; i++) {
        ctx.beginPath();
        ctx.roundRect(8 + i * (width + 7), y, width, height, 6);
        ctx.fill();
      }
    });
  }),
  roughness: 0.6,
});
const trackpad = new THREE.MeshPhysicalMaterial({ color: 0xc9cbce, metalness: 0.2, roughness: 0.25, clearcoat: 0.5 });

// The screen shows its picture as it is: it lights itself, and the tone
// mapping of the photo must not change the theme's colors. Shrunk onto the
// screen, the picture is read from a sharper level of its mipmaps than the GPU
// picks, which would blur small text
function screenMaterial(texture) {
  const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', 'diffuseColor *= texture2D( map, vMapUv, -1.0 );');
  };
  return material;
}

// ---------------------------------------------------------------------------
// Devices

function shadowing(object) {
  object.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  return object;
}

function roundedRect(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

// A slab with rounded corners and rounded edges, centered, its front at +z
function slabGeometry(width, height, depth, radius) {
  const edge = Math.min(depth / 2, 0.3) * 0.9;
  const geometry = new THREE.ExtrudeGeometry(roundedRect(width - 2 * edge, height - 2 * edge, radius - edge), {
    depth: depth - 2 * edge,
    bevelEnabled: true,
    bevelThickness: edge,
    bevelSize: edge,
    bevelSegments: 5,
    curveSegments: 16,
  });
  geometry.translate(0, 0, -(depth - 2 * edge) / 2);
  return geometry;
}

// A display: the screen's picture with nothing over it, so its colors come out
// exactly as the theme draws them
function display(texture, width, height) {
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), screenMaterial(texture));
}

function laptop(texture) {
  const group = new THREE.Group();
  const width = 35.6;
  const depth = 24.8;

  const base = new THREE.Mesh(new RoundedBoxGeometry(width, 1.5, depth, 4, 0.55), aluminium);
  base.position.y = 0.95;
  group.add(base);
  const keyboard = new THREE.Mesh(new THREE.PlaneGeometry(27.5, 11.5), keys);
  keyboard.rotation.x = -Math.PI / 2;
  keyboard.position.set(0, 1.705, -5);
  group.add(keyboard);
  const pad = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(13, 8, 0.6), 8), trackpad);
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(0, 1.705, 6.6);
  group.add(pad);
  for (const x of [-15.5, 15.5]) {
    for (const z of [-10.5, 10.5]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.2, 16), rubber);
      foot.position.set(x, 0.1, z);
      group.add(foot);
    }
  }

  // the lid turns about the hinge at the back of the base
  const hinge = new THREE.Group();
  hinge.position.set(0, 1.7, -depth / 2 + 0.4);
  hinge.rotation.x = THREE.MathUtils.degToRad(-12);
  group.add(hinge);
  const lidHeight = 23.6;
  const lid = new THREE.Mesh(slabGeometry(width, lidHeight, 0.55, 0.9), aluminium);
  lid.position.set(0, lidHeight / 2, -0.28);
  hinge.add(lid);
  const bezel = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(width - 0.25, lidHeight - 0.25, 0.75), 12), glass);
  bezel.position.set(0, lidHeight / 2, 0.005);
  hinge.add(bezel);
  // a 1440 x 900 screen, with a wider bezel below than above
  const screenWidth = 32.4;
  const screenHeight = (screenWidth * 900) / 1440;
  const screen = display(texture, screenWidth, screenHeight);
  screen.position.set(0, 2.0 + screenHeight / 2, 0.01);
  hinge.add(screen);

  return shadowing(group);
}

// A tablet or a phone: a slab of metal with the screen behind black glass
function handheld(texture, { width, height, depth, radius, bezel, screenRatio }) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(slabGeometry(width, height, depth, radius), graphite));
  const front = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(width - 0.14, height - 0.14, radius - 0.07), 16), glass);
  front.position.z = depth / 2 + 0.003;
  group.add(front);
  const screenWidth = width - 2 * bezel;
  const screen = display(texture, screenWidth, screenWidth / screenRatio);
  screen.position.z = depth / 2 + 0.006;
  group.add(screen);
  return shadowing(group);
}

// The soft dark patch where an object stands on the table: the room's light
// can not reach under and right around it. `width` and `depth` are the
// footprint, `blur` how far the darkness spreads beyond it
function contactShadow(width, depth, blur, opacity) {
  const scale = 20;
  const pad = blur * 2;
  const texture = canvasTexture((width + 2 * pad) * scale, (depth + 2 * pad) * scale, (ctx) => {
    ctx.filter = `blur(${blur * scale * 0.5}px)`;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.roundRect(pad * scale, pad * scale, width * scale, depth * scale, Math.min(width, depth) * scale * 0.2);
    ctx.fill();
  });
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(width + 2 * pad, depth + 2 * pad), new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity, depthWrite: false }));
  patch.rotation.x = -Math.PI / 2;
  patch.position.y = 0.02;
  return patch;
}

// Stands a slab on the table, leaning back by `degrees`
function lean(object, height, degrees) {
  const pivot = new THREE.Group();
  object.position.y = height / 2;
  pivot.add(object);
  pivot.rotation.x = THREE.MathUtils.degToRad(-degrees);
  return pivot;
}

// ---------------------------------------------------------------------------
// Plants

// A roundish leaf along +y from its stalk, folded along its midrib and bent
// back towards its tip
function leafGeometry(length, width, fold, bend) {
  const rows = 12;
  const cols = 8;
  const positions = [];
  const uvs = [];
  const index = [];
  for (let i = 0; i <= rows; i++) {
    const u = i / rows;
    const half = width * 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 0.6);
    for (let j = 0; j <= cols; j++) {
      const v = (j / cols) * 2 - 1;
      const x = v * half;
      positions.push(x, u * length, fold * Math.abs(x) - bend * u * u * length);
      uvs.push((v + 1) / 2, u);
    }
  }
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const a = i * (cols + 1) + j;
      const b = a + cols + 1;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

// A plant whose stems rise from `base`, hidden behind the devices, and arch out
// towards `side` (-1 left, 1 right, 0 up), with leaves from `leafStart` of a
// stem's length on; `early` from 0 to 1 moves the stems out sideways low down
// rather than arching out at the top. The stems stay close to the wall, in the
// narrow gap behind the devices
function plant(seed, { base, stems, height, side, spread, leafSize, leafStart = 0.35, early = 0 }) {
  const rng = random(seed);
  const group = new THREE.Group();
  const texture = leafTexture();
  const shades = [0, 1, 2, 3, 4].map(() => new THREE.MeshStandardMaterial({ map: texture, color: new THREE.Color().setHSL(between(rng, 0.2, 0.3), between(rng, 0.1, 0.3), between(rng, 0.75, 0.97)), roughness: 0.42, side: THREE.DoubleSide }));
  const stemMaterial = new THREE.MeshStandardMaterial({ color: 0x55703a, roughness: 0.7 });
  const leaves = [0, 1, 2, 3].map(() => leafGeometry(leafSize, leafSize * between(rng, 0.8, 0.95), between(rng, 0.2, 0.4), between(rng, 0.05, 0.15)));
  const toCamera = new THREE.Vector3(0, 0.25, 1).normalize();

  for (let s = 0; s < stems; s++) {
    const h = height * between(rng, 0.5, 1);
    const outward = (side + between(rng, -spread, spread)) * h * between(rng, 0.35, 0.75);
    const forward = between(rng, -0.1, 0.1) * h * 0.25;
    const droop = Math.abs(side) * (1 - early) * between(rng, 0, 0.3) * h;
    const start = base.clone().add(new THREE.Vector3(between(rng, -1.5, 1.5), 7.5, between(rng, -0.4, 0.4)));
    const out = [0.08, 0.45, 0.85, 1.1].map((f, i) => THREE.MathUtils.lerp(f, [0.55, 0.85, 0.95, 1.05][i], early));
    const up = [0.4, 0.85].map((f, i) => THREE.MathUtils.lerp(f, [0.12, 0.5][i], early));
    const curve = new THREE.CatmullRomCurve3([start, start.clone().add(new THREE.Vector3(outward * out[0], h * up[0], forward * 0.2)), start.clone().add(new THREE.Vector3(outward * out[1], h * up[1], forward * 0.6)), start.clone().add(new THREE.Vector3(outward * out[2], h - droop * 0.4, forward * 0.9)), start.clone().add(new THREE.Vector3(outward * out[3], h - droop, forward))]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.12, 6), stemMaterial));

    const count = Math.round((curve.getLength() / leafSize) * 1.3 * (1 - leafStart));
    for (let k = 0; k < count; k++) {
      const u = Math.min(leafStart + ((1 - leafStart) * (k + between(rng, 0, 0.5))) / count, 1);
      const at = curve.getPointAt(u);
      const tangent = curve.getTangentAt(u);
      const sideways = new THREE.Vector3()
        .crossVectors(tangent, toCamera)
        .normalize()
        .multiplyScalar(k % 2 ? 1 : -1);
      const direction = sideways
        .multiplyScalar(0.8)
        .add(tangent.clone().multiplyScalar(0.6))
        .add(new THREE.Vector3(between(rng, -0.3, 0.3), between(rng, -0.25, 0.2), between(rng, -0.2, 0.5)))
        .normalize();
      const facing = toCamera
        .clone()
        .add(new THREE.Vector3(between(rng, -0.9, 0.9), between(rng, -0.2, 1), between(rng, -0.6, 0.2)))
        .normalize();
      const normal = facing.sub(direction.clone().multiplyScalar(facing.dot(direction))).normalize();
      const across = new THREE.Vector3().crossVectors(direction, normal);
      const scale = between(rng, 0.75, 1.15) * (0.7 + 0.4 * u);
      const leaf = new THREE.Mesh(leaves[Math.floor(rng() * leaves.length)], shades[Math.floor(rng() * shades.length)]);
      leaf.matrixAutoUpdate = false;
      leaf.matrix
        .makeBasis(across, direction, normal)
        .scale(new THREE.Vector3(scale, scale, scale))
        .setPosition(at);
      group.add(leaf);
    }
  }
  return shadowing(group);
}

// ---------------------------------------------------------------------------
// Scene

// The room around the set, which the glossy surfaces mirror: light from above,
// a warm floor, and a window to the upper left where the sun comes from
function room() {
  const scene = new THREE.Scene();
  const sphere = new THREE.SphereGeometry(100, 64, 32);
  const colors = [];
  const position = sphere.getAttribute('position');
  const color = new THREE.Color();
  for (let i = 0; i < position.count; i++) {
    const up = position.getY(i) / 100;
    color.setRGB(0.8, 0.79, 0.77).lerp(up > 0 ? new THREE.Color(1, 1, 1) : new THREE.Color(0.42, 0.38, 0.33), Math.abs(up));
    colors.push(color.r, color.g, color.b);
  }
  sphere.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const window = new THREE.Mesh(new THREE.PlaneGeometry(60, 45), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.8, 4.5), side: THREE.DoubleSide }));
  window.position.set(-55, 60, 50);
  window.lookAt(0, 0, 0);
  scene.add(window);
  return scene;
}

async function screens() {
  const loader = new THREE.TextureLoader();
  const load = async (name) => {
    const texture = await loader.loadAsync(`/screens/${name}.png`);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 16;
    return texture;
  };
  const [laptop, tablet, phone] = await Promise.all(['laptop', 'tablet', 'phone'].map(load));
  return { laptop, tablet, phone };
}

async function render() {
  const textures = await screens();

  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(WIDTH, HEIGHT);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  document.querySelector('.photo').append(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(room(), 0.02).texture;
  scene.environmentIntensity = 0.5;

  // the wall right behind the devices, the tablet almost leaning on it, so
  // their shadows fall on it; and the table in front of it
  const grain = plaster();
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(300, 150), new THREE.MeshStandardMaterial({ color: 0xcfcfcf, roughness: 0.95, bumpMap: grain, bumpScale: 0.5 }));
  wall.position.set(0, 75, -29.5);
  wall.receiveShadow = true;
  scene.add(wall);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(300, 200), new THREE.MeshStandardMaterial({ color: 0xd8d8d8, roughness: 0.75 }));
  table.rotation.x = -Math.PI / 2;
  table.position.set(0, 0, 55);
  table.receiveShadow = true;
  scene.add(table);

  // the plants: a bush beside the left edge of the tablet, a slender one
  // right of the laptop, and the top of one above the corner of the laptop
  scene.add(plant(11, { base: new THREE.Vector3(-17, 0, -28), stems: 15, height: 13, side: -1.6, spread: 0.4, leafSize: 3.4, leafStart: 0.2, early: 0.6 }));
  scene.add(plant(23, { base: new THREE.Vector3(22, 0, -28), stems: 9, height: 18, side: 1.35, spread: 0.2, leafSize: 3.2, leafStart: 0.1, early: 1 }));
  scene.add(plant(37, { base: new THREE.Vector3(3, 0, -28), stems: 7, height: 28, side: -0.3, spread: 0.5, leafSize: 3.2, leafStart: 0.7 }));

  // the tablet stands behind the laptop, the phone in front of it
  const tablet = handheld(textures.tablet, { width: 21.5, height: 28.8, depth: 0.6, radius: 1.2, bezel: 1.1, screenRatio: 778 / 1038 });
  const tabletStand = lean(tablet, 28.8, 8);
  tabletStand.position.set(-12, 0, -22);
  tabletStand.rotation.y = THREE.MathUtils.degToRad(3);
  scene.add(tabletStand);
  const tabletContact = contactShadow(21.5, 1.6, 1.2, 0.55);
  tabletContact.position.set(-12, 0.02, -22.5);
  tabletContact.rotation.z = THREE.MathUtils.degToRad(3);
  scene.add(tabletContact);

  const book = laptop(textures.laptop);
  book.position.set(10, 0, 0);
  book.add(contactShadow(35, 24.2, 1.6, 0.6));
  scene.add(book);

  const phone = handheld(textures.phone, { width: 7.5, height: 15.2, depth: 0.8, radius: 1.05, bezel: 0.4, screenRatio: 450 / 801 });
  const phoneStand = lean(phone, 15.2, 10);
  phoneStand.position.set(-19, 0, 20);
  phoneStand.rotation.y = THREE.MathUtils.degToRad(6);
  scene.add(phoneStand);
  const phoneContact = contactShadow(7.5, 1.6, 0.8, 0.6);
  phoneContact.position.set(-19, 0.02, 19.6);
  phoneContact.rotation.z = THREE.MathUtils.degToRad(6);
  scene.add(phoneContact);

  // soft daylight from a large window up to the right, so the devices throw
  // their shadows to the left, onto the wall and the table, and the room's
  // light filling the rest
  const sun = new THREE.DirectionalLight(0xffffff, 3.6);
  sun.position.set(100, 100, 70);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 1, far: 400 });
  sun.shadow.radius = 14;
  // the room lightens every shadow, or the one of the phone, long across the lit
  // table right in front of the camera, would cut through the picture
  sun.shadow.intensity = 0.6;
  sun.shadow.blurSamples = 32;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfcfcf, 0.3));

  // a long lens from a little above the table, as for a product photo
  const camera = new THREE.PerspectiveCamera(9.6, WIDTH / HEIGHT, 10, 1000);
  camera.position.set(3, 21, 205);
  camera.lookAt(3, 13.8, 0);

  renderer.render(scene, camera);
  await new Promise((resolve) => requestAnimationFrame(resolve));
}

render().then(
  () => (window.showcase = 'done'),
  (err) => (window.showcase = String(err?.stack ?? err))
);
