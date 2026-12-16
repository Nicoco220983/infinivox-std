// Visual catalog rabbit: soft rounded body, long ears and a compact tail.
({ THREE, shared }) => {
  const group = new THREE.Group();
  const mat = (color, roughness) => new THREE.MeshStandardMaterial({
    color,
    roughness: roughness === undefined ? 1 : roughness,
    flatShading: true,
  });
  const fur = mat(0xc9b8a1);
  const belly = mat(0xefe6d8);
  const inner = mat(0xd9a4a8);
  const eye = mat(0x20171a);
  const nose = mat(0xc06a72);

  const add = (geometry, material, x, y, z, rx, ry, rz, sx, sy, sz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.scale.set(sx || 1, sy || 1, sz || 1);
    group.add(mesh);
    return mesh;
  };

  add(new THREE.SphereGeometry(0.28, 8, 6), fur, 0, -0.12, -0.02, 0, 0, 0, 1, 0.9, 1.22);
  add(new THREE.SphereGeometry(0.2, 8, 5), belly, 0, -0.2, 0.12, 0, 0, 0, 0.85, 0.55, 1.1);
  add(new THREE.SphereGeometry(0.21, 8, 6), fur, 0, 0.16, 0.3);
  add(new THREE.SphereGeometry(0.13, 6, 4), fur, 0, 0.06, 0.24, 0, 0, 0, 1.2, 0.8, 1);
  add(new THREE.SphereGeometry(0.07, 6, 4), belly, 0, 0.02, 0.42, 0, 0, 0, 1, 0.8, 0.8);

  // Ears with a soft inner colour.
  add(new THREE.CapsuleGeometry(0.055, 0.28, 2, 5), fur, -0.09, 0.46, 0.26, -0.12, 0, -0.12);
  add(new THREE.CapsuleGeometry(0.055, 0.28, 2, 5), fur, 0.09, 0.46, 0.26, -0.12, 0, 0.12);
  add(new THREE.CapsuleGeometry(0.025, 0.2, 2, 4), inner, -0.09, 0.46, 0.31, -0.12, 0, -0.12);
  add(new THREE.CapsuleGeometry(0.025, 0.2, 2, 4), inner, 0.09, 0.46, 0.31, -0.12, 0, 0.12);

  // Face, feet and tail.
  add(new THREE.SphereGeometry(0.037, 6, 4), eye, -0.075, 0.2, 0.47);
  add(new THREE.SphereGeometry(0.037, 6, 4), eye, 0.075, 0.2, 0.47);
  add(new THREE.SphereGeometry(0.027, 4, 3), nose, 0, 0.12, 0.5);
  add(new THREE.BoxGeometry(0.13, 0.08, 0.24), fur, -0.13, -0.31, 0.16);
  add(new THREE.BoxGeometry(0.13, 0.08, 0.24), fur, 0.13, -0.31, 0.16);
  add(new THREE.SphereGeometry(0.09, 6, 4), belly, 0, -0.05, -0.38);

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
