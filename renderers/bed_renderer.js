// Visual catalog bed: a timber frame with posts, mattress, blanket and pillow.
// The group origin is the anchor cell centre; the eight occupied cells span
// x = 0..1.5 m and z = 0..0.5 m, so the frame stays inside -0.25..1.75 m / -0.25..0.75 m.
({ THREE, shared }) => {
  const group = new THREE.Group();
  const mat = (color, roughness) => new THREE.MeshStandardMaterial({
    color,
    roughness: roughness === undefined ? 0.9 : roughness,
    flatShading: true,
  });
  const wood = mat(0x6b3f24);
  const darkWood = mat(0x4b2b18);
  const sheet = mat(0xd9d2c2, 1);
  const blanket = mat(0x8a3f4f);
  const pillow = mat(0xe8e0ce, 1);
  const trim = mat(0x7f5a34);

  const add = (geometry, material, x, y, z, rx, ry, rz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    group.add(mesh);
    return mesh;
  };

  // Posts, rails and slats.
  for (const x of [-0.22, 1.72]) {
    for (const z of [-0.22, 0.72]) {
      add(new THREE.CylinderGeometry(0.038, 0.045, 0.62, 6), wood, x, 0.29, z);
      add(new THREE.SphereGeometry(0.055, 6, 4), trim, x, 0.6, z);
    }
  }
  add(new THREE.BoxGeometry(1.94, 0.08, 0.08), wood, 0.75, 0.2, -0.22);
  add(new THREE.BoxGeometry(1.94, 0.08, 0.08), wood, 0.75, 0.2, 0.72);
  add(new THREE.BoxGeometry(0.08, 0.08, 0.94), wood, -0.22, 0.2, 0.25);
  add(new THREE.BoxGeometry(0.08, 0.08, 0.94), wood, 1.72, 0.2, 0.25);
  for (let index = 0; index < 5; index += 1) {
    add(new THREE.BoxGeometry(1.82, 0.045, 0.08), darkWood, 0.75, 0.19, -0.15 + index * 0.2);
  }

  // Headboard and footboard.
  add(new THREE.BoxGeometry(0.08, 0.62, 0.98), wood, -0.24, 0.37, 0.25);
  add(new THREE.BoxGeometry(0.08, 0.34, 0.98), wood, 1.74, 0.25, 0.25);
  add(new THREE.BoxGeometry(0.1, 0.08, 1.02), trim, -0.24, 0.68, 0.25);

  // Mattress, blanket and pillow sit on the frame.
  add(new THREE.BoxGeometry(1.9, 0.17, 0.88), sheet, 0.75, 0.3, 0.25);
  add(new THREE.BoxGeometry(1.06, 0.055, 0.92), blanket, 1.13, 0.4, 0.25);
  add(new THREE.BoxGeometry(0.4, 0.13, 0.7), pillow, 0.08, 0.42, 0.25, 0, 0.04, 0);

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
