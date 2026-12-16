// Review copy for std:rabbit_renderer@0.1.0. The renderer JSON embeds this text.
({ THREE, shared }) => {
  const group = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: 0xc9b8a1, roughness: 1 });
  const belly = new THREE.MeshStandardMaterial({ color: 0xefe6d8, roughness: 1 });
  const eye = new THREE.MeshStandardMaterial({ color: 0x20171a, roughness: 1 });
  const nose = new THREE.MeshStandardMaterial({ color: 0xc06a72, roughness: 1 });

  const part = (width, height, depth, material, x, y, z) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  };

  part(0.42, 0.34, 0.62, fur, 0, -0.12, -0.05);
  part(0.28, 0.2, 0.42, belly, 0, -0.2, 0.02);
  part(0.22, 0.22, 0.24, fur, 0, 0.06, 0.3);
  part(0.1, 0.26, 0.1, fur, -0.08, 0.3, 0.27);
  part(0.1, 0.26, 0.1, fur, 0.08, 0.3, 0.27);
  part(0.05, 0.05, 0.02, eye, -0.06, 0.1, 0.425);
  part(0.05, 0.05, 0.02, eye, 0.06, 0.1, 0.425);
  part(0.04, 0.03, 0.02, nose, 0, 0.02, 0.43);
  const tail = part(0.08, 0.08, 0.08, belly, 0, -0.02, -0.4);
  tail.rotation.x = 0.25;

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
