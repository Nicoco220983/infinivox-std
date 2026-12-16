// Visual catalog player: deliberately low-poly, with limbs overlapping the
// torso and pelvis so there are no floating gaps. The transform is the collider
// centre, so the shoes sit at -0.9 and the head reaches about +0.9.
({ THREE, shared }) => {
  const group = new THREE.Group();
  const mat = (color, roughness, metalness) => new THREE.MeshStandardMaterial({
    color,
    roughness: roughness === undefined ? 0.92 : roughness,
    metalness: metalness === undefined ? 0 : metalness,
    flatShading: true,
  });
  const skin = mat(0xd9a066, 0.95);
  const hair = mat(0x3b2a1f, 1);
  const shirt = mat(0xc25a1e, 0.9);
  const scarf = mat(0x1f7a7a, 0.85);
  const pants = mat(0x2f3b52, 0.95);
  const shoes = mat(0x1f1f24, 1);
  const eye = mat(0x151820, 1);
  const mouth = mat(0x7a4433, 1);

  const part = (geometry, material, x, y, z, rx, ry, rz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    group.add(mesh);
    return mesh;
  };

  // Legs, shoes, pelvis and torso all share overlapping spans. The pelvis
  // bridges the torso bottom at -0.13 with the leg tops at -0.21.
  part(new THREE.BoxGeometry(0.17, 0.62, 0.18), pants, -0.11, -0.52, 0);
  part(new THREE.BoxGeometry(0.17, 0.62, 0.18), pants, 0.11, -0.52, 0);
  part(new THREE.BoxGeometry(0.19, 0.12, 0.28), shoes, -0.11, -0.84, 0.04);
  part(new THREE.BoxGeometry(0.19, 0.12, 0.28), shoes, 0.11, -0.84, 0.04);
  part(new THREE.BoxGeometry(0.38, 0.18, 0.24), pants, 0, -0.16, 0);
  part(new THREE.BoxGeometry(0.44, 0.52, 0.24), shirt, 0, 0.13, 0);
  part(new THREE.BoxGeometry(0.56, 0.18, 0.26), shirt, 0, 0.36, 0);

  // Arms start inside the shoulder span at x = +/-0.30 and hands overlap the
  // arm bottoms, so the silhouette is connected instead of floating.
  part(new THREE.BoxGeometry(0.14, 0.54, 0.16), shirt, -0.3, 0.13, 0);
  part(new THREE.BoxGeometry(0.14, 0.54, 0.16), shirt, 0.3, 0.13, 0);
  part(new THREE.BoxGeometry(0.14, 0.12, 0.16), skin, -0.3, -0.19, 0);
  part(new THREE.BoxGeometry(0.14, 0.12, 0.16), skin, 0.3, -0.19, 0);

  // Low-poly neck, head, hair cap and face on +Z.
  part(new THREE.BoxGeometry(0.14, 0.14, 0.14), skin, 0, 0.47, 0);
  part(new THREE.SphereGeometry(0.21, 8, 6), skin, 0, 0.68, 0);
  part(new THREE.SphereGeometry(0.225, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.6), hair, 0, 0.69, -0.01);
  part(new THREE.BoxGeometry(0.42, 0.16, 0.06), hair, 0, 0.76, -0.18);
  part(new THREE.BoxGeometry(0.06, 0.055, 0.02), eye, -0.08, 0.7, 0.205);
  part(new THREE.BoxGeometry(0.06, 0.055, 0.02), eye, 0.08, 0.7, 0.205);
  part(new THREE.BoxGeometry(0.06, 0.07, 0.06), skin, 0, 0.655, 0.215);
  part(new THREE.BoxGeometry(0.1, 0.02, 0.02), mouth, 0, 0.595, 0.21);

  // Scarf collar and a short tail; both sit on the shoulder seam.
  part(new THREE.CylinderGeometry(0.235, 0.265, 0.1, 8), scarf, 0, 0.43, 0);
  part(new THREE.BoxGeometry(0.1, 0.28, 0.08), scarf, 0.11, 0.28, -0.16, 0, 0, -0.18);

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
