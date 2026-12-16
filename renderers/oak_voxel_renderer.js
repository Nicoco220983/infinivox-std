// Programmatic oak textures for the visual catalog. The log and the leaves are
// distinct voxel types and share this renderer; the engine evaluates the source
// once, then calls the entry once per (definition, state, orientation).
(() => {
  const textures = new Map();
  const materials = new Map();

  const hash = (x, y, seed) => {
    let value = Math.imul(x + 17, 0x9e3779b1) ^
      Math.imul(y + 31, 0x85ebca6b) ^
      Math.imul(seed + 7, 0xc2b2ae35);
    value ^= value >>> 15;
    value = Math.imul(value, 0x2c1b3c6d);
    value ^= value >>> 12;
    return value >>> 0;
  };

  const clamp = (value) => Math.max(0, Math.min(255, Math.round(value * 255)));

  const texture = (THREE, key, baseHex, paint) => {
    const cached = textures.get(key);
    if (cached !== undefined) {
      return cached;
    }
    const size = 16;
    const data = new Uint8Array(size * size * 4);
    const base = new THREE.Color(baseHex).convertLinearToSRGB();
    const color = new THREE.Color();
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        paint(color.copy(base), x, y, (hash(x, y, 7) & 255) / 255);
        const offset = (x + y * size) * 4;
        data[offset] = clamp(color.r);
        data[offset + 1] = clamp(color.g);
        data[offset + 2] = clamp(color.b);
        data[offset + 3] = 255;
      }
    }
    const result = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    result.magFilter = THREE.NearestFilter;
    result.minFilter = THREE.NearestFilter;
    result.wrapS = THREE.RepeatWrapping;
    result.wrapT = THREE.RepeatWrapping;
    result.generateMipmaps = false;
    result.colorSpace = THREE.SRGBColorSpace;
    result.needsUpdate = true;
    textures.set(key, result);
    return result;
  };

  const material = (THREE, key, map) => {
    const cached = materials.get(key);
    if (cached !== undefined) {
      return cached;
    }
    const result = new THREE.MeshLambertMaterial({ map });
    materials.set(key, result);
    return result;
  };

  const box = (THREE, material) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material);
    mesh.position.set(0.5, 0.5, 0.5);
    return mesh;
  };

  const bark = (THREE, baseHex) =>
    material(THREE, "oak_log", texture(THREE, "oak_log", baseHex, (color, x, y, n) => {
      const streak = (hash(x, 0, 19) & 255) / 255;
      if (streak < 0.24) {
        color.multiplyScalar(0.52);
      } else if (streak > 0.86) {
        color.multiplyScalar(1.16);
      } else {
        color.multiplyScalar(0.82 + n * 0.28);
      }
      if ((hash(x, y, 23) & 7) === 0) {
        color.multiplyScalar(0.82);
      }
    }));

  const leaves = (THREE, baseHex) =>
    material(THREE, "oak_leaves", texture(THREE, "oak_leaves", baseHex, (color, x, y, n) => {
      const clump = (hash(x >> 1, y >> 1, 31) & 255) / 255;
      if (clump < 0.3) {
        color.multiplyScalar(0.56);
      } else if (clump > 0.8) {
        color.multiplyScalar(1.18);
      } else {
        color.multiplyScalar(0.84 + n * 0.26);
      }
      if ((hash(x, y, 43) & 15) === 0) {
        color.multiplyScalar(0.8);
      }
    }));

  return ({ THREE, definition }) => {
    const name = typeof definition.name === "string" ? definition.name : "";
    const block = definition.mesh && definition.mesh.block ? definition.mesh.block : {};
    const base = new THREE.Group();
    const map = name === "oak_leaves"
      ? leaves(THREE, block.color || "#3f7f2f")
      : bark(THREE, block.color || "#6b4f2a");
    base.add(box(THREE, map));
    return { base, detail: [] };
  };
})()
