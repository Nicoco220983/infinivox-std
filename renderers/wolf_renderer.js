// Visual catalog wolf: layered low-poly body with light chest and belly, a
// tapered muzzle, upright ears, amber eyes and a bushy raised tail. The
// transform is the collider centre; feet sit just above -0.6.
({ THREE, shared }) => {
  const group = new THREE.Group();
  const mat = (color, roughness) => new THREE.MeshStandardMaterial({
    color,
    roughness: roughness === undefined ? 0.95 : roughness,
    flatShading: true,
  });
  const fur = mat(0x8b5a2b);
  const darkFur = mat(0x563718);
  const ruff = mat(0xab895e);
  const muzzleMat = mat(0xb39168);
  const belly = mat(0xceb892);
  const innerEar = mat(0x82594a);
  const nose = mat(0x211b18, 1);
  const eye = mat(0xd7b84a, 0.8);
  const pupil = mat(0x151a1f, 1);

  const add = (geometry, material, x, y, z, rx, ry, rz, sx, sy, sz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.scale.set(sx || 1, sy || 1, sz || 1);
    group.add(mesh);
    return mesh;
  };

  // Overlapping chest, barrel and haunches give a deeper, more wolf-like torso.
  add(new THREE.CapsuleGeometry(0.22, 0.36, 3, 7), fur, 0, -0.11, 0, Math.PI / 2, 0, 0);
  add(new THREE.SphereGeometry(0.25, 8, 6), fur, 0, -0.1, 0.27, 0, 0, 0, 1, 0.9, 1.15);
  add(new THREE.SphereGeometry(0.245, 8, 6), fur, 0, -0.11, -0.25, 0, 0, 0, 1.02, 0.94, 1.12);
  add(new THREE.SphereGeometry(0.205, 8, 5), belly, 0, -0.255, 0.09, 0, 0, 0, 0.84, 0.55, 1.5);
  add(new THREE.SphereGeometry(0.18, 8, 5), ruff, 0, -0.1, 0.44, 0, 0, 0, 0.72, 0.92, 0.58);

  // Neck and broad head with a tapered muzzle.
  add(new THREE.SphereGeometry(0.16, 8, 6), fur, 0, 0.04, 0.5, 0, 0, 0, 0.92, 0.92, 1.15);
  add(new THREE.SphereGeometry(0.225, 8, 6), fur, 0, 0.16, 0.66, 0, 0, 0, 1.08, 0.94, 1);
  add(new THREE.CylinderGeometry(0.06, 0.12, 0.28, 6), muzzleMat, 0, 0.1, 0.86, Math.PI / 2, 0, 0);
  add(new THREE.CylinderGeometry(0.05, 0.095, 0.22, 6), muzzleMat, 0, 0.025, 0.82, Math.PI / 2, 0, 0);
  add(new THREE.SphereGeometry(0.066, 6, 4), nose, 0, 0.11, 0.99, 0, 0, 0, 1.15, 0.78, 0.75);
  add(new THREE.BoxGeometry(0.1, 0.022, 0.06), nose, 0, 0.045, 0.88);

  // Upright ears with inner ear colour, brows and dark-rimmed eyes.
  add(new THREE.ConeGeometry(0.08, 0.22, 4), fur, -0.14, 0.42, 0.61, -0.12, 0, 0.14);
  add(new THREE.ConeGeometry(0.08, 0.22, 4), fur, 0.14, 0.42, 0.61, -0.12, 0, -0.14);
  add(new THREE.ConeGeometry(0.042, 0.14, 4), innerEar, -0.14, 0.41, 0.65, -0.12, 0, 0.14);
  add(new THREE.ConeGeometry(0.042, 0.14, 4), innerEar, 0.14, 0.41, 0.65, -0.12, 0, -0.14);
  add(new THREE.BoxGeometry(0.11, 0.032, 0.05), darkFur, -0.095, 0.275, 0.82, 0, 0, -0.25);
  add(new THREE.BoxGeometry(0.11, 0.032, 0.05), darkFur, 0.095, 0.275, 0.82, 0, 0, 0.25);
  add(new THREE.SphereGeometry(0.045, 6, 4), darkFur, -0.09, 0.22, 0.84, 0, 0, 0, 0.9, 0.9, 0.55);
  add(new THREE.SphereGeometry(0.045, 6, 4), darkFur, 0.09, 0.22, 0.84, 0, 0, 0, 0.9, 0.9, 0.55);
  add(new THREE.SphereGeometry(0.03, 6, 4), eye, -0.09, 0.22, 0.862);
  add(new THREE.SphereGeometry(0.03, 6, 4), eye, 0.09, 0.22, 0.862);
  add(new THREE.SphereGeometry(0.015, 4, 3), pupil, -0.09, 0.22, 0.885);
  add(new THREE.SphereGeometry(0.015, 4, 3), pupil, 0.09, 0.22, 0.885);

  // Shoulders, haunches, legs and paws.
  add(new THREE.SphereGeometry(0.1, 6, 5), fur, -0.155, -0.23, 0.34, 0, 0, 0, 0.85, 1.15, 1);
  add(new THREE.SphereGeometry(0.1, 6, 5), fur, 0.155, -0.23, 0.34, 0, 0, 0, 0.85, 1.15, 1);
  add(new THREE.SphereGeometry(0.145, 7, 5), fur, -0.165, -0.25, -0.34, 0, 0, 0, 0.8, 1.15, 1.15);
  add(new THREE.SphereGeometry(0.145, 7, 5), fur, 0.165, -0.25, -0.34, 0, 0, 0, 0.8, 1.15, 1.15);
  add(new THREE.CapsuleGeometry(0.052, 0.28, 2, 5), fur, -0.165, -0.385, 0.37);
  add(new THREE.CapsuleGeometry(0.052, 0.28, 2, 5), fur, 0.165, -0.385, 0.37);
  add(new THREE.CapsuleGeometry(0.057, 0.27, 2, 5), fur, -0.175, -0.39, -0.36);
  add(new THREE.CapsuleGeometry(0.057, 0.27, 2, 5), fur, 0.175, -0.39, -0.36);
  add(new THREE.SphereGeometry(0.075, 6, 4), darkFur, -0.165, -0.545, 0.405, 0, 0, 0, 1, 0.62, 1.25);
  add(new THREE.SphereGeometry(0.075, 6, 4), darkFur, 0.165, -0.545, 0.405, 0, 0, 0, 1, 0.62, 1.25);
  add(new THREE.SphereGeometry(0.075, 6, 4), darkFur, -0.175, -0.545, -0.395, 0, 0, 0, 1, 0.62, 1.25);
  add(new THREE.SphereGeometry(0.075, 6, 4), darkFur, 0.175, -0.545, -0.395, 0, 0, 0, 1, 0.62, 1.25);

  // Bushy tail curving up behind the rump with a dark tip.
  add(new THREE.SphereGeometry(0.085, 6, 5), fur, 0, 0.01, -0.56, 0, 0, 0, 0.9, 1, 1.1);
  add(new THREE.CapsuleGeometry(0.072, 0.22, 3, 6), fur, 0, 0.09, -0.68, -0.6, 0, 0);
  add(new THREE.SphereGeometry(0.058, 6, 4), darkFur, 0, 0.23, -0.78, 0, 0, 0, 0.9, 1.1, 0.9);

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
