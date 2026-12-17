// Shared Lane A template for the visual catalog. The engine evaluates this
// source once, then calls the returned entry once per (type, state, orientation).
// Materials and generated textures are cached so many variants share buckets.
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

  const texture = (THREE, key, mode, baseHex, accentHex, strength) => {
    const cached = textures.get(key);
    if (cached !== undefined) {
      return cached;
    }
    const size = 16;
    const data = new Uint8Array(size * size * 4);
    const base = new THREE.Color(baseHex).convertLinearToSRGB();
    const accent = new THREE.Color(accentHex).convertLinearToSRGB();
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const n = (hash(x, y, mode) & 255) / 255;
        const t = 0.5 + (n - 0.5) * strength;
        let r = base.r + (accent.r - base.r) * t;
        let g = base.g + (accent.g - base.g) * t;
        let b = base.b + (accent.b - base.b) * t;
        if (mode === 1) {
          if (hash(x, y, 91) % 41 === 0) {
            r *= 0.58;
            g *= 0.58;
            b *= 0.58;
          }
        } else if (mode === 2) {
          if ((x + y * 3) % 7 === 0) {
            r *= 0.78;
            g *= 0.9;
            b *= 0.78;
          } else if (n > 0.82) {
            r = Math.min(1, r * 1.18);
            g = Math.min(1, g * 1.12);
            b *= 0.9;
          }
        } else if (mode === 3) {
          if (hash(x * 3, y * 2, 77) % 23 === 0) {
            r *= 0.52;
            g *= 0.52;
            b *= 0.52;
          }
        } else if (mode === 4) {
          const edge = size - 4 - (hash(x, 3, 29) % 3);
          if (y >= edge || (y === edge - 1 && hash(x, 9, 41) % 4 === 0)) {
            r = 0.29 + 0.05 * n;
            g = 0.48 + 0.08 * n;
            b = 0.20 + 0.04 * n;
          }
        } else if (mode === 5) {
          if (hash(x * 2, y * 5, 53) % 19 === 0) {
            r *= 0.72;
            g *= 0.85;
            b = Math.min(1, b * 1.12);
          }
        } else if (mode === 6) {
          const wave = Math.round(Math.sin(x * 0.8) * 2);
          if ((y + wave + 16) % 6 === 0) {
            r = Math.min(1, r * 1.25);
            g = Math.min(1, g * 1.18);
            b = Math.min(1, b * 1.1);
          }
        } else if (mode === 7) {
          if (n > 0.88) {
            r = Math.min(1, r * 1.5);
            g = Math.min(1, g * 1.45);
            b = Math.min(1, b * 1.35);
          }
        }
        const offset = (x + y * size) * 4;
        data[offset] = clamp(r);
        data[offset + 1] = clamp(g);
        data[offset + 2] = clamp(b);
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

  const material = (THREE, key, options) => {
    const cached = materials.get(key);
    if (cached !== undefined) {
      return cached;
    }
    const result = new THREE.MeshLambertMaterial(options);
    materials.set(key, result);
    return result;
  };

  const textured = (THREE, key, mode, base, accent, strength, options) =>
    material(THREE, key, Object.assign({
      map: texture(THREE, key, mode, base, accent, strength),
    }, options || {}));

  const blade = (THREE, height, width, angle, radius, material, y, lean) => {
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    const uvs = [];
    const colors = [];
    const levels = [0, 0.38, 0.72, 1];
    const shades = [0.7, 0.82, 0.93, 1];
    const bend = lean === undefined ? 0.16 : lean;
    const points = [];
    for (let index = 0; index < levels.length; index += 1) {
      const t = levels[index];
      const cx = bend * height * t * t;
      const cz = bend * 0.35 * height * t * t;
      const half = width * Math.pow(1 - t, 0.75);
      const py = t * height;
      points.push([
        [cx - half, py, cz],
        [cx + half, py, cz],
      ]);
    }
    const push = (point, u, v, shade) => {
      positions.push(point[0], point[1], point[2]);
      uvs.push(u, v);
      colors.push(shade, shade, shade);
    };
    for (let index = 0; index < levels.length - 1; index += 1) {
      const lower = points[index];
      const upper = points[index + 1];
      const v0 = 0.05 + levels[index] * 0.9;
      const v1 = 0.05 + levels[index + 1] * 0.9;
      const s0 = shades[index];
      const s1 = shades[index + 1];
      if (index === levels.length - 2) {
        push(lower[0], 0.15, v0, s0);
        push(upper[0], 0.5, v1, s1);
        push(lower[1], 0.85, v0, s0);
      } else {
        push(lower[0], 0.12, v0, s0);
        push(upper[0], 0.18, v1, s1);
        push(lower[1], 0.88, v0, s0);

        push(lower[1], 0.88, v0, s0);
        push(upper[0], 0.18, v1, s1);
        push(upper[1], 0.82, v1, s1);
      }
    }
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(
      0.5 + Math.cos(angle) * radius,
      y === undefined ? 0 : y,
      0.5 + Math.sin(angle) * radius,
    );
    mesh.rotation.y = angle;
    return mesh;
  };

  const blades = (THREE, count, height, spread, material, y) => {
    const group = new THREE.Group();
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2 + ((index * 7) % 5) * 0.31;
      const radius = spread * (0.15 + 0.85 * ((index * 37) % 11) / 10);
      const width = (0.03 + 0.022 * ((index * 13) % 7) / 6) *
        (0.85 + 0.3 * ((index * 5) % 3) / 2);
      const taper = 0.62 + 0.45 * ((index * 17) % 13) / 12;
      const lean = (((index * 11) % 9) - 4) / 18;
      group.add(blade(THREE, height * taper, width, angle, radius, material, y, lean));
    }
    return group;
  };

  const box = (THREE, material) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material);
    mesh.position.set(0.5, 0.5, 0.5);
    return mesh;
  };

  return ({ THREE, definition, state }) => {
    const name = typeof definition.name === "string" ? definition.name : "";
    const block = definition.mesh && definition.mesh.block ? definition.mesh.block : {};
    const base = new THREE.Group();
    const detail = [];
    let stone;
    let dirt;
    let grass;
    let grassSide;
    let water;
    let ice;
    let clay;
    let slate;
    let basalt;
    let crystal;
    let green;
    let gold;

    if (name === "stone") {
      stone = textured(THREE, "stone", 3, block.color || "#7c7c7c", "#4b4b4b", 0.36);
      base.add(box(THREE, stone));
    } else if (name === "dirt") {
      dirt = textured(THREE, "dirt", 1, block.color || "#6b4f2a", "#3d2b18", 0.5);
      base.add(box(THREE, dirt));
    } else if (name === "grass_block") {
      dirt = textured(THREE, "dirt", 1, "#6b4f2a", "#3d2b18", 0.5);
      grass = textured(THREE, "grass", 2, block.color || "#4f8f3f", "#2e6b2a", 0.55);
      grassSide = textured(THREE, "grass_side", 4, "#6b4f2a", "#3d2b18", 0.5);
      green = material(THREE, "grass_blade", {
        color: 0x9ccf6a,
        side: THREE.DoubleSide,
        vertexColors: true,
      });
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        [grassSide, grassSide, grass, dirt, grassSide, grassSide],
      );
      mesh.position.set(0.5, 0.5, 0.5);
      base.add(mesh);
      detail.push({
        variants: [
          { object: blades(THREE, 9, 0.32, 0.34, green, 1.0), weightBps: 900, variation: { yaw: 4, mirror: true } },
          { object: blades(THREE, 5, 0.24, 0.28, green, 1.0), weightBps: 600, variation: { yaw: 4, mirror: true } },
          { object: blades(THREE, 12, 0.4, 0.38, green, 1.0), weightBps: 500, variation: { yaw: 4, mirror: true } },
          { object: null, weightBps: 8000, variation: { yaw: 4, mirror: true } },
        ],
        maxDistanceChunks: 2,
        cullFaces: 8,
      });
      detail.push({
        variants: [
          { object: blades(THREE, 4, 0.22, 0.26, green, 1.0), weightBps: 800, variation: { yaw: 4, mirror: true } },
          { object: blades(THREE, 2, 0.18, 0.2, green, 1.0), weightBps: 400, variation: { yaw: 4, mirror: true } },
          { object: null, weightBps: 8800, variation: { yaw: 4, mirror: true } },
        ],
        maxDistanceChunks: 4,
        cullFaces: 8,
      });
    } else if (name === "ice") {
      ice = textured(THREE, "ice", 5, block.color || "#a8e0ff", "#4d8fbf", 0.22, {
        transparent: true,
        opacity: 0.74,
        depthWrite: false,
      });
      base.add(box(THREE, ice));
    } else if (name === "water") {
      if (state > 0) {
        const height = 0.08 + 0.92 * (state / 15);
        water = textured(THREE, "water", 6, block.color || "#2f6fbf", "#8fd0ff", 0.42, {
          transparent: true,
          opacity: 0.72,
          depthWrite: false,
        });
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, height, 1), water);
        mesh.position.set(0.5, height / 2, 0.5);
        base.add(mesh);
      }
    } else if (name === "clay") {
      clay = textured(THREE, "clay", 1, block.color || "#b06a4a", "#74422f", 0.32);
      base.add(box(THREE, clay));
    } else if (name === "slate") {
      slate = textured(THREE, "slate", 3, block.color || "#56606a", "#303940", 0.3);
      base.add(box(THREE, slate));
    } else if (name === "basalt") {
      basalt = textured(THREE, "basalt", 3, block.color || "#3f3a3f", "#201d23", 0.24);
      base.add(box(THREE, basalt));
    } else if (name === "glow_crystal") {
      crystal = textured(THREE, "crystal", 7, block.color || "#6fe0d0", "#229f8f", 0.38, {
        side: THREE.DoubleSide,
      });
      crystal.emissive = new THREE.Color("#2fbfa8");
      crystal.emissiveIntensity = 0.9;
      base.add(box(THREE, crystal));
      const shards = new THREE.Group();
      for (let index = 0; index < 4; index += 1) {
        const geometry = new THREE.ConeGeometry(0.06, 0.3, 4);
        const mesh = new THREE.Mesh(geometry, crystal);
        mesh.position.set(0.28 + (index % 2) * 0.44, 1.0, 0.3 + Math.floor(index / 2) * 0.4);
        mesh.rotation.z = (index % 2 === 0 ? -1 : 1) * 0.22;
        shards.add(mesh);
      }
      detail.push({ object: shards, maxDistanceChunks: 3, cullFaces: 0, variation: { yaw: 4, mirror: true } });
    } else if (name === "tall_grass") {
      green = material(THREE, "grass_blade", {
        color: 0x9ccf6a,
        side: THREE.DoubleSide,
        vertexColors: true,
      });
      detail.push({
        variants: [
          { object: blades(THREE, 14, 0.58, 0.34, green), weightBps: 4000, variation: { yaw: 4, mirror: true } },
          { object: blades(THREE, 10, 0.7, 0.28, green), weightBps: 3500, variation: { yaw: 4, mirror: true } },
          { object: blades(THREE, 17, 0.5, 0.38, green), weightBps: 2500, variation: { yaw: 4, mirror: true } },
        ],
        maxDistanceChunks: 2,
        cullFaces: 8,
      });
      detail.push({
        variants: [
          { object: blades(THREE, 6, 0.42, 0.3, green), weightBps: 5500, variation: { yaw: 4, mirror: true } },
          { object: blades(THREE, 5, 0.36, 0.24, green), weightBps: 4500, variation: { yaw: 4, mirror: true } },
        ],
        maxDistanceChunks: 4,
        cullFaces: 8,
      });
    } else if (name === "wheat") {
      const maturity = state / 7;
      const height = 0.2 + 0.58 * maturity;
      green = material(THREE, "wheat_stem", {
        color: 0x9dbf58,
        side: THREE.DoubleSide,
        vertexColors: true,
      });
      gold = material(THREE, "wheat_grain", { color: 0xd7b45a, side: THREE.DoubleSide });
      const band = new THREE.Group();
      band.add(blades(THREE, 6, height, 0.18, green));
      for (let index = 0; index < 3; index += 1) {
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.1, 0.045), gold);
        head.position.set(0.36 + index * 0.14, height + 0.1, 0.42 + (index % 2) * 0.12);
        band.add(head);
      }
      detail.push({ object: band, maxDistanceChunks: 3, cullFaces: 8, variation: { yaw: 4, mirror: true } });
      detail.push({ object: blades(THREE, 3, height * 0.8, 0.16, green), maxDistanceChunks: 5, cullFaces: 8, variation: { yaw: 4, mirror: true } });
    } else if (name === "fern") {
      green = material(THREE, "fern", {
        color: 0x5fb87c,
        side: THREE.DoubleSide,
        vertexColors: true,
      });
      const band = new THREE.Group();
      band.add(blades(THREE, 7, 0.34 + state * 0.03, 0.3, green));
      detail.push({ object: band, maxDistanceChunks: 2, cullFaces: 8, variation: { yaw: 4, mirror: true } });
      detail.push({ object: blades(THREE, 3, 0.24, 0.24, green), maxDistanceChunks: 4, cullFaces: 8, variation: { yaw: 4, mirror: true } });
    } else {
      const fallback = textured(THREE, "fallback", 0, block.color || "#808080", "#505050", 0.25);
      base.add(box(THREE, fallback));
    }
    return { base, detail };
  };
})()
