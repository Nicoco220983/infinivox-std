// Visual catalog archer: a low-poly hooded humanoid with the same connected
// shoulder/pelvis proportions as the player, plus a bow and quiver.
({ THREE, shared, animation }) => {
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

  const part = (parent, geometry, material, x, y, z, rx, ry, rz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    parent.add(mesh);
    return mesh;
  };

  const torso = part(group, new THREE.BoxGeometry(0.42, 0.52, 0.23), tunic, 0, 0.13, 0);
  part(group, new THREE.BoxGeometry(0.36, 0.18, 0.23), leather, 0, -0.16, 0);
  part(group, new THREE.BoxGeometry(0.54, 0.18, 0.25), leather, 0, 0.36, 0);

  part(group, new THREE.BoxGeometry(0.14, 0.14, 0.14), skin, 0, 0.47, 0);
  part(group, new THREE.SphereGeometry(0.205, 8, 6), skin, 0, 0.68, 0);
  part(group, new THREE.SphereGeometry(0.235, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.82), hood, 0, 0.69, -0.02);
  part(group, new THREE.ConeGeometry(0.16, 0.2, 6), hood, 0, 0.86, -0.12);
  part(group, new THREE.BoxGeometry(0.06, 0.05, 0.02), eye, -0.08, 0.7, 0.195);
  part(group, new THREE.BoxGeometry(0.06, 0.05, 0.02), eye, 0.08, 0.7, 0.195);

  part(group, new THREE.BoxGeometry(0.15, 0.34, 0.11), leather, 0.2, 0.16, -0.2, 0, 0, -0.16);
  for (let index = 0; index < 3; index += 1) {
    part(group, new THREE.CylinderGeometry(0.007, 0.007, 0.3, 4), metal, 0.21 + index * 0.03, 0.42, -0.2, 0, 0, 0.08);
  }

  const legL = new THREE.Group();
  legL.name = "leg_l";
  legL.position.set(-0.11, -0.2, 0);
  part(legL, new THREE.BoxGeometry(0.16, 0.62, 0.17), tunic, 0, -0.32, 0);
  part(legL, new THREE.BoxGeometry(0.18, 0.12, 0.27), boots, 0, -0.64, 0.04);
  group.add(legL);

  const legR = new THREE.Group();
  legR.name = "leg_r";
  legR.position.set(0.11, -0.2, 0);
  part(legR, new THREE.BoxGeometry(0.16, 0.62, 0.17), tunic, 0, -0.32, 0);
  part(legR, new THREE.BoxGeometry(0.18, 0.12, 0.27), boots, 0, -0.64, 0.04);
  group.add(legR);

  const armL = new THREE.Group();
  armL.name = "arm_l";
  armL.position.set(-0.29, 0.4, 0);
  part(armL, new THREE.BoxGeometry(0.13, 0.54, 0.15), tunic, 0, -0.27, 0);
  part(armL, new THREE.BoxGeometry(0.13, 0.12, 0.15), skin, 0, -0.59, 0);
  part(armL, new THREE.TorusGeometry(0.28, 0.012, 4, 10, Math.PI * 1.2), leather, -0.15, -0.22, 0, 0, Math.PI / 2, -0.6);
  part(armL, new THREE.CylinderGeometry(0.004, 0.004, 0.55, 4), metal, -0.15, -0.22, 0.0, 0, 0, 0.1);
  group.add(armL);

  const armR = new THREE.Group();
  armR.name = "arm_r";
  armR.position.set(0.29, 0.4, 0);
  part(armR, new THREE.BoxGeometry(0.13, 0.54, 0.15), tunic, 0, -0.27, 0);
  part(armR, new THREE.BoxGeometry(0.13, 0.12, 0.15), skin, 0, -0.59, 0);
  group.add(armR);

  torso.onBeforeRender = () => {
    const action = animation === undefined ? "idle" : animation.action;
    const speed = animation === undefined ? 0 : Math.abs(animation.speed);
    const event = animation === undefined ? undefined : animation.event;
    const stride = action === "run"
      ? 0.7
      : action === "walk"
        ? 0.4 + Math.min(0.2, speed * 0.04)
        : 0;
    legL.rotation.x = stride;
    legR.rotation.x = -stride;
    armL.rotation.x = action === "attack" ? -1.15 : -stride;
    armR.rotation.x = action === "attack" ? -1.1 : stride;
    if (action === "jump" || action === "fall") {
      legL.rotation.x = 0.25;
      legR.rotation.x = -0.25;
      armL.rotation.x = -0.9;
      armR.rotation.x = -0.9;
    } else if (action === "attack") {
      legL.rotation.x = -0.15;
      legR.rotation.x = 0.15;
    }
    if (event === "damaged") {
      armL.rotation.x = 0.2;
      armR.rotation.x = 0.35;
    } else if (event === "died") {
      legL.rotation.x = 0.45;
      legR.rotation.x = -0.25;
      armL.rotation.x = 0.6;
      armR.rotation.x = 0.4;
    }
  };

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
