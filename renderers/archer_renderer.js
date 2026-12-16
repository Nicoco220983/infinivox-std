// Visual catalog archer: a low-poly hooded humanoid with the same connected
// shoulder/pelvis proportions as the player, plus a bow and quiver.
({ THREE, shared }) => {
  const group = new THREE.Group();
  const mat = (color, roughness, metalness) => new THREE.MeshStandardMaterial({
    color,
    roughness: roughness === undefined ? 0.92 : roughness,
    metalness: metalness === undefined ? 0 : metalness,
    flatShading: true,
  });
  const skin = mat(0xc99462, 0.95);
  const tunic = mat(0x3f6b3a);
  const leather = mat(0x6f4a2a);
  const hood = mat(0x2f4f34);
  const boots = mat(0x2a211c, 1);
  const metal = mat(0xb8aa8f, 0.5, 0.35);
  const eye = mat(0x171a20, 1);

  const part = (geometry, material, x, y, z, rx, ry, rz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    group.add(mesh);
    return mesh;
  };

  part(new THREE.BoxGeometry(0.16, 0.62, 0.17), tunic, -0.11, -0.52, 0);
  part(new THREE.BoxGeometry(0.16, 0.62, 0.17), tunic, 0.11, -0.52, 0);
  part(new THREE.BoxGeometry(0.18, 0.12, 0.27), boots, -0.11, -0.84, 0.04);
  part(new THREE.BoxGeometry(0.18, 0.12, 0.27), boots, 0.11, -0.84, 0.04);
  part(new THREE.BoxGeometry(0.36, 0.18, 0.23), leather, 0, -0.16, 0);
  part(new THREE.BoxGeometry(0.42, 0.52, 0.23), tunic, 0, 0.13, 0);
  part(new THREE.BoxGeometry(0.54, 0.18, 0.25), leather, 0, 0.36, 0);

  part(new THREE.BoxGeometry(0.13, 0.54, 0.15), tunic, -0.29, 0.13, 0);
  part(new THREE.BoxGeometry(0.13, 0.54, 0.15), tunic, 0.29, 0.13, 0);
  part(new THREE.BoxGeometry(0.13, 0.12, 0.15), skin, -0.29, -0.19, 0);
  part(new THREE.BoxGeometry(0.13, 0.12, 0.15), skin, 0.29, -0.19, 0);

  part(new THREE.BoxGeometry(0.14, 0.14, 0.14), skin, 0, 0.47, 0);
  part(new THREE.SphereGeometry(0.205, 8, 6), skin, 0, 0.68, 0);
  part(new THREE.SphereGeometry(0.235, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.82), hood, 0, 0.69, -0.02);
  part(new THREE.ConeGeometry(0.16, 0.2, 6), hood, 0, 0.86, -0.12);
  part(new THREE.BoxGeometry(0.06, 0.05, 0.02), eye, -0.08, 0.7, 0.195);
  part(new THREE.BoxGeometry(0.06, 0.05, 0.02), eye, 0.08, 0.7, 0.195);

  // Bow, string and quiver.
  part(new THREE.TorusGeometry(0.28, 0.012, 4, 10, Math.PI * 1.2), leather, -0.44, 0.18, 0, 0, Math.PI / 2, -0.6);
  part(new THREE.CylinderGeometry(0.004, 0.004, 0.55, 4), metal, -0.44, 0.18, 0.0, 0, 0, 0.1);
  part(new THREE.BoxGeometry(0.15, 0.34, 0.11), leather, 0.2, 0.16, -0.2, 0, 0, -0.16);
  for (let index = 0; index < 3; index += 1) {
    part(new THREE.CylinderGeometry(0.007, 0.007, 0.3, 4), metal, 0.21 + index * 0.03, 0.42, -0.2, 0, 0, 0.08);
  }

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
