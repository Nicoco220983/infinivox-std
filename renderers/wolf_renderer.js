// Visual catalog wolf: rounded body, wedge snout, upright ears and a tapered
// tail. The transform is the collider centre; feet sit just above -0.6.
({ THREE, shared }) => {
  const group = new THREE.Group();
  const mat = (color, roughness) => new THREE.MeshStandardMaterial({
    color,
    roughness: roughness === undefined ? 0.95 : roughness,
    flatShading: true,
  });
  const fur = mat(0x8b5a2b);
  const darkFur = mat(0x5f3d20);
  const belly = mat(0xc9b18a);
  const nose = mat(0x211b18, 1);
  const eye = mat(0xd7c56a, 0.8);
  const pupil = mat(0x151a1f, 1);

  const add = (geometry, material, x, y, z, rx, ry, rz, sx, sy, sz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.scale.set(sx || 1, sy || 1, sz || 1);
    group.add(mesh);
    return mesh;
  };

  add(new THREE.CapsuleGeometry(0.25, 0.62, 3, 6), fur, 0, -0.14, 0, Math.PI / 2, 0, 0, 1, 1, 1);
  add(new THREE.SphereGeometry(0.24, 8, 6), belly, 0, -0.32, 0.06, 0, 0, 0, 1.1, 0.55, 1.8);
  add(new THREE.SphereGeometry(0.23, 8, 6), fur, 0, 0.14, 0.58);
  add(new THREE.SphereGeometry(0.2, 8, 5), darkFur, 0, 0.29, 0.54, 0, 0, 0, 1.1, 0.55, 0.9);

  // Snout, nose and jaw.
  add(new THREE.CylinderGeometry(0.075, 0.13, 0.3, 6), fur, 0, 0.08, 0.82, Math.PI / 2, 0, 0);
  add(new THREE.SphereGeometry(0.065, 6, 4), nose, 0, 0.1, 0.98, 0, 0, 0, 1.1, 0.7, 0.7);
  add(new THREE.BoxGeometry(0.12, 0.03, 0.08), nose, 0, 0.03, 0.86);

  // Ears and eyes.
  add(new THREE.ConeGeometry(0.075, 0.2, 4), fur, -0.14, 0.4, 0.52, 0, 0, -0.18);
  add(new THREE.ConeGeometry(0.075, 0.2, 4), fur, 0.14, 0.4, 0.52, 0, 0, 0.18);
  add(new THREE.SphereGeometry(0.036, 6, 4), eye, -0.09, 0.2, 0.76);
  add(new THREE.SphereGeometry(0.036, 6, 4), eye, 0.09, 0.2, 0.76);
  add(new THREE.SphereGeometry(0.018, 4, 3), pupil, -0.09, 0.2, 0.79);
  add(new THREE.SphereGeometry(0.018, 4, 3), pupil, 0.09, 0.2, 0.79);

  // Legs and paws.
  add(new THREE.CapsuleGeometry(0.06, 0.3, 2, 5), fur, -0.19, -0.41, 0.36);
  add(new THREE.CapsuleGeometry(0.06, 0.3, 2, 5), fur, 0.19, -0.41, 0.36);
  add(new THREE.CapsuleGeometry(0.06, 0.3, 2, 5), fur, -0.19, -0.41, -0.36);
  add(new THREE.CapsuleGeometry(0.06, 0.3, 2, 5), fur, 0.19, -0.41, -0.36);
  add(new THREE.SphereGeometry(0.075, 6, 4), darkFur, -0.19, -0.56, 0.4, 0, 0, 0, 1, 0.6, 1.2);
  add(new THREE.SphereGeometry(0.075, 6, 4), darkFur, 0.19, -0.56, 0.4, 0, 0, 0, 1, 0.6, 1.2);
  add(new THREE.SphereGeometry(0.075, 6, 4), darkFur, -0.19, -0.56, -0.4, 0, 0, 0, 1, 0.6, 1.2);
  add(new THREE.SphereGeometry(0.075, 6, 4), darkFur, 0.19, -0.56, -0.4, 0, 0, 0, 1, 0.6, 1.2);

  // Tail raised behind the body.
  add(new THREE.CapsuleGeometry(0.055, 0.34, 2, 5), fur, 0, 0.05, -0.68, -0.55, 0, 0, 1, 1, 1);

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
