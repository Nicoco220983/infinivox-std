// Visual catalog chest: a compact timber body with a rounded lid, iron bands
// and a latch. The visual stays inside the single 0.5 m occupancy cell.
({ THREE, shared }) => {
  const group = new THREE.Group();
  const mat = (color, roughness, metalness) => new THREE.MeshStandardMaterial({
    color,
    roughness: roughness === undefined ? 0.92 : roughness,
    metalness: metalness === undefined ? 0 : metalness,
    flatShading: true,
  });
  const wood = mat(0x8a5a2b);
  const darkWood = mat(0x4a2f18);
  const metal = mat(0x8f8f96, 0.55, 0.45);
  const brass = mat(0xc9a24a, 0.5, 0.35);

  const add = (geometry, material, x, y, z, rx, ry, rz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    group.add(mesh);
    return mesh;
  };

  // Body, plinth and feet.
  add(new THREE.BoxGeometry(0.44, 0.25, 0.34), wood, 0, -0.07, 0);
  add(new THREE.BoxGeometry(0.46, 0.035, 0.36), darkWood, 0, -0.2, 0);
  for (const x of [-0.18, 0.18]) {
    for (const z of [-0.13, 0.13]) {
      add(new THREE.BoxGeometry(0.06, 0.05, 0.06), darkWood, x, -0.235, z);
    }
  }

  // Rounded lid and top plank.
  add(new THREE.CylinderGeometry(0.145, 0.145, 0.44, 8), wood, 0, 0.12, 0, 0, 0, Math.PI / 2);
  add(new THREE.BoxGeometry(0.44, 0.045, 0.3), darkWood, 0, 0.2, 0);

  // Iron bands, hinges and latch.
  for (const x of [-0.14, 0.14]) {
    add(new THREE.BoxGeometry(0.035, 0.37, 0.36), metal, x, 0.02, 0);
  }
  add(new THREE.BoxGeometry(0.08, 0.1, 0.035), brass, 0, 0.08, 0.18);
  add(new THREE.BoxGeometry(0.045, 0.05, 0.02), darkWood, 0, 0.08, 0.2);
  for (const x of [-0.14, 0.14]) {
    add(new THREE.BoxGeometry(0.035, 0.035, 0.03), metal, x, 0.18, -0.17);
  }

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
