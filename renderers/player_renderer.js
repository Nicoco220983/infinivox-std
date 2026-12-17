// Visual catalog player: deliberately low-poly, with limbs overlapping the
// torso and pelvis so there are no floating gaps. The transform is the collider
// centre, so the shoes sit at -0.9 and the head reaches about +0.9.
({ THREE, shared, animation }) => {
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

  const part = (parent, geometry, material, x, y, z, rx, ry, rz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    parent.add(mesh);
    return mesh;
  };

  // Static torso, pelvis, scarf, neck and head stay on the root. The torso is
  // registered first so its onBeforeRender hook updates the limb groups before
  // they are drawn.
  part(group, new THREE.BoxGeometry(0.38, 0.18, 0.24), pants, 0, -0.16, 0);
  const torso = part(group, new THREE.BoxGeometry(0.44, 0.52, 0.24), shirt, 0, 0.13, 0);
  part(group, new THREE.BoxGeometry(0.56, 0.18, 0.26), shirt, 0, 0.36, 0);
  part(group, new THREE.CylinderGeometry(0.235, 0.265, 0.1, 8), scarf, 0, 0.43, 0);
  part(group, new THREE.BoxGeometry(0.1, 0.28, 0.08), scarf, 0.11, 0.28, -0.16, 0, 0, -0.18);
  part(group, new THREE.BoxGeometry(0.14, 0.14, 0.14), skin, 0, 0.47, 0);
  part(group, new THREE.SphereGeometry(0.21, 8, 6), skin, 0, 0.68, 0);
  part(group, new THREE.SphereGeometry(0.225, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.6), hair, 0, 0.69, -0.01);
  part(group, new THREE.BoxGeometry(0.42, 0.16, 0.06), hair, 0, 0.76, -0.18);
  part(group, new THREE.BoxGeometry(0.06, 0.055, 0.02), eye, -0.08, 0.7, 0.205);
  part(group, new THREE.BoxGeometry(0.06, 0.055, 0.02), eye, 0.08, 0.7, 0.205);
  part(group, new THREE.BoxGeometry(0.06, 0.07, 0.06), skin, 0, 0.655, 0.215);
  part(group, new THREE.BoxGeometry(0.1, 0.02, 0.02), mouth, 0, 0.595, 0.21);

  // Movable limbs are part groups; anchors for equipment live in the same
  // group as the part so animated transforms propagate to the item visual.
  const legL = new THREE.Group();
  legL.name = "leg_l";
  legL.position.set(-0.11, -0.2, 0);
  part(legL, new THREE.BoxGeometry(0.17, 0.62, 0.18), pants, 0, -0.32, 0);
  part(legL, new THREE.BoxGeometry(0.19, 0.12, 0.28), shoes, 0, -0.64, 0.04);
  group.add(legL);

  const legR = new THREE.Group();
  legR.name = "leg_r";
  legR.position.set(0.11, -0.2, 0);
  part(legR, new THREE.BoxGeometry(0.17, 0.62, 0.18), pants, 0, -0.32, 0);
  part(legR, new THREE.BoxGeometry(0.19, 0.12, 0.28), shoes, 0, -0.64, 0.04);
  group.add(legR);

  const armL = new THREE.Group();
  armL.name = "arm_l";
  armL.position.set(-0.3, 0.4, 0);
  part(armL, new THREE.BoxGeometry(0.14, 0.54, 0.16), shirt, 0, -0.27, 0);
  part(armL, new THREE.BoxGeometry(0.14, 0.12, 0.16), skin, 0, -0.59, 0);
  group.add(armL);

  const armR = new THREE.Group();
  armR.name = "arm_r";
  armR.position.set(0.3, 0.4, 0);
  part(armR, new THREE.BoxGeometry(0.14, 0.54, 0.16), shirt, 0, -0.27, 0);
  part(armR, new THREE.BoxGeometry(0.14, 0.12, 0.16), skin, 0, -0.59, 0);
  const handR = new THREE.Group();
  handR.position.set(0, -0.59, 0);
  armR.add(handR);
  group.add(armR);

  // Grip-origin anchors in renderer metres. hand_r sits under the animated
  // right arm; chest sits at the front of the torso.
  const chest = new THREE.Group();
  chest.position.set(0, 0.2, 0.16);
  group.add(chest);
  group.userData.ivAttachments = { hand_r: handR, chest };

  // Renderer-owned animation reads the mutable engine animation input in its
  // own onBeforeRender hook. The engine never calls the renderer per frame.
  torso.onBeforeRender = () => {
    const action = animation === undefined ? "idle" : animation.action;
    const speed = animation === undefined ? 0 : Math.abs(animation.speed);
    const stride = action === "run"
      ? 0.7
      : action === "walk"
        ? 0.4 + Math.min(0.2, speed * 0.04)
        : 0;
    legL.rotation.x = stride;
    legR.rotation.x = -stride;
    armL.rotation.x = action === "attack" ? -0.5 : -stride;
    armR.rotation.x = action === "attack" ? -1.25 : stride;
    if (action === "jump" || action === "fall") {
      legL.rotation.x = 0.25;
      legR.rotation.x = -0.25;
      armL.rotation.x = -0.9;
      armR.rotation.x = -0.9;
    } else if (action === "damaged") {
      armL.rotation.x = 0.2;
      armR.rotation.x = 0.35;
    }
  };

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
