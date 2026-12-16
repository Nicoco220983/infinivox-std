// Visual catalog training dummy: a timber post with a rope-bound target disc.
({ THREE, shared }) => {
  const group = new THREE.Group();
  const mat = (color, roughness) => new THREE.MeshStandardMaterial({
    color,
    roughness: roughness === undefined ? 1 : roughness,
    flatShading: true,
  });
  const wood = mat(0x6b4a2a);
  const straw = mat(0xc9a45a);
  const rope = mat(0x8a6a3a);
  const red = mat(0xa53f32);
  const cream = mat(0xe8dcc0);
  const dark = mat(0x2f241c);

  const add = (geometry, material, x, y, z, rx, ry, rz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    group.add(mesh);
    return mesh;
  };

  // Base, post and crossbar.
  add(new THREE.CylinderGeometry(0.26, 0.3, 0.18, 8), wood, 0, -0.9, 0);
  add(new THREE.CylinderGeometry(0.07, 0.08, 1.35, 6), wood, 0, -0.2, 0);
  add(new THREE.BoxGeometry(0.9, 0.09, 0.09), wood, 0, 0.28, 0);
  for (const x of [-0.4, 0.4]) {
    add(new THREE.CapsuleGeometry(0.05, 0.32, 2, 5), straw, x, 0.05, 0, 0, 0, x < 0 ? 0.1 : -0.1);
  }

  // Target disc, rings and straw binding.
  add(new THREE.CylinderGeometry(0.31, 0.31, 0.07, 12), straw, 0, 0.28, 0.34, Math.PI / 2, 0, 0);
  add(new THREE.CylinderGeometry(0.23, 0.23, 0.075, 12), cream, 0, 0.28, 0.35, Math.PI / 2, 0, 0);
  add(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 12), red, 0, 0.28, 0.36, Math.PI / 2, 0, 0);
  add(new THREE.CylinderGeometry(0.06, 0.06, 0.085, 8), cream, 0, 0.28, 0.37, Math.PI / 2, 0, 0);
  add(new THREE.TorusGeometry(0.31, 0.025, 4, 10), rope, 0, 0.28, 0.31, 0, 0, 0);

  // Head, tuft and simple face.
  add(new THREE.SphereGeometry(0.17, 8, 6), straw, 0, 0.58, 0);
  add(new THREE.ConeGeometry(0.15, 0.18, 6), straw, 0, 0.74, 0);
  add(new THREE.SphereGeometry(0.035, 4, 3), dark, -0.06, 0.6, 0.15);
  add(new THREE.SphereGeometry(0.035, 4, 3), dark, 0.06, 0.6, 0.15);
  add(new THREE.BoxGeometry(0.11, 0.025, 0.02), dark, 0, 0.53, 0.16);

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
