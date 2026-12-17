({ THREE, shared, animation }) => {
  const group = new THREE.Group();
  const body = new THREE.Group();
  body.name = "body";
  group.add(body);
  const mat = (color, roughness) => new THREE.MeshStandardMaterial({
    color,
    roughness: roughness === undefined ? 0.95 : roughness,
    flatShading: true,
  });
  const coat = mat(0xb97b45);
  const darkCoat = mat(0x7d4d2a);
  const cream = mat(0xe2cfa5);
  const crest = mat(0xd97132);
  const horn = mat(0x31585a, 0.8);
  const claw = mat(0x2a2320, 1);
  const eye = mat(0xe6b84a, 0.7);
  const pupil = mat(0x17140f, 1);

  const add = (parent, geometry, material, x, y, z, rx, ry, rz, sx, sy, sz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.scale.set(sx || 1, sy || 1, sz || 1);
    parent.add(mesh);
    return mesh;
  };

  const torso = add(body, new THREE.CapsuleGeometry(0.23, 0.5, 3, 7), coat, 0, -0.02, 0, Math.PI / 2, 0, 0);
  add(body, new THREE.SphereGeometry(0.25, 8, 6), coat, 0, 0, 0.3, 0, 0, 0, 1, 0.95, 1.1);
  add(body, new THREE.SphereGeometry(0.24, 8, 6), coat, 0, -0.01, -0.3, 0, 0, 0, 1, 0.95, 1.1);
  add(body, new THREE.SphereGeometry(0.21, 8, 5), cream, 0, -0.17, 0.02, 0, 0, 0, 0.78, 0.5, 1.55);
  add(body, new THREE.ConeGeometry(0.09, 0.16, 4), crest, 0, 0.27, 0.16, 0, 0, 0, 0.55, 1, 1);
  add(body, new THREE.ConeGeometry(0.09, 0.18, 4), crest, 0, 0.31, 0.02, 0, 0, 0, 0.55, 1, 1);
  add(body, new THREE.ConeGeometry(0.09, 0.14, 4), crest, 0, 0.27, -0.16, 0, 0, 0, 0.55, 1, 1);

  const back = new THREE.Group();
  back.name = "back_anchor";
  back.position.set(0, 0.225, -0.12);
  body.add(back);

  const head = new THREE.Group();
  head.name = "head";
  head.position.set(0, 0.13, 0.28);
  body.add(head);
  add(head, new THREE.SphereGeometry(0.16, 8, 6), coat, 0, 0.03, -0.03, 0, 0, 0, 0.8, 0.95, 1.1);
  add(head, new THREE.SphereGeometry(0.17, 8, 6), coat, 0, 0.19, 0.1, 0, 0, 0, 0.92, 0.9, 1.12);
  add(head, new THREE.CylinderGeometry(0.065, 0.115, 0.26, 6), darkCoat, 0, 0.17, 0.28, Math.PI / 2, 0, 0);
  add(head, new THREE.SphereGeometry(0.055, 6, 4), claw, 0, 0.17, 0.43, 0, 0, 0, 1.1, 0.8, 0.8);
  add(head, new THREE.ConeGeometry(0.04, 0.18, 4), horn, -0.07, 0.35, 0, -0.65, 0, 0.18);
  add(head, new THREE.ConeGeometry(0.04, 0.18, 4), horn, 0.07, 0.35, 0, -0.65, 0, -0.18);
  add(head, new THREE.SphereGeometry(0.047, 6, 4), darkCoat, -0.095, 0.23, 0.2, 0, 0, 0, 0.9, 0.9, 0.55);
  add(head, new THREE.SphereGeometry(0.047, 6, 4), darkCoat, 0.095, 0.23, 0.2, 0, 0, 0, 0.9, 0.9, 0.55);
  add(head, new THREE.SphereGeometry(0.032, 6, 4), eye, -0.095, 0.23, 0.228);
  add(head, new THREE.SphereGeometry(0.032, 6, 4), eye, 0.095, 0.23, 0.228);
  add(head, new THREE.SphereGeometry(0.016, 4, 3), pupil, -0.095, 0.23, 0.247);
  add(head, new THREE.SphereGeometry(0.016, 4, 3), pupil, 0.095, 0.23, 0.247);

  const jaw = new THREE.Group();
  jaw.name = "jaw";
  jaw.position.set(0, 0.09, 0.16);
  head.add(jaw);
  add(jaw, new THREE.SphereGeometry(0.09, 6, 4), darkCoat, 0, -0.035, 0.16, 0, 0, 0, 1, 0.42, 1.5);
  add(jaw, new THREE.SphereGeometry(0.045, 5, 3), claw, 0, -0.01, 0.31, 0, 0, 0, 1, 0.6, 0.9);

  const jawAnchor = new THREE.Group();
  jawAnchor.name = "jaw_anchor";
  jawAnchor.position.set(0, -0.02, 0.27);
  jaw.add(jawAnchor);

  const leg = (name, x, y, z, hind) => {
    const limb = new THREE.Group();
    limb.name = name;
    limb.position.set(x, y, z);
    body.add(limb);
    add(limb, new THREE.SphereGeometry(hind ? 0.12 : 0.1, 6, 5), coat, 0, 0, 0, 0, 0, 0, 0.82, 1.2, 1.12);
    add(limb, new THREE.CapsuleGeometry(0.055, 0.24, 2, 5), coat, 0, -0.16, 0.01);
    add(limb, new THREE.SphereGeometry(0.075, 6, 4), claw, 0, -0.31, 0.04, 0, 0, 0, 1, 0.58, 1.2);
    return limb;
  };
  const legFL = leg("leg_fl", -0.2, -0.15, 0.24, false);
  const legFR = leg("leg_fr", 0.2, -0.15, 0.24, false);
  const legRL = leg("leg_rl", -0.21, -0.18, -0.26, true);
  const legRR = leg("leg_rr", 0.21, -0.18, -0.26, true);

  const tail = new THREE.Group();
  tail.name = "tail";
  tail.position.set(0, -0.02, -0.45);
  body.add(tail);
  add(tail, new THREE.SphereGeometry(0.09, 6, 5), coat, 0, 0, 0, 0, 0, 0, 0.9, 0.95, 1.1);
  add(tail, new THREE.CapsuleGeometry(0.06, 0.26, 3, 5), coat, 0, 0.04, -0.18, Math.PI / 2, 0, 0);
  add(tail, new THREE.SphereGeometry(0.085, 6, 4), crest, 0, 0.12, -0.34, 0, 0, 0, 0.9, 1.1, 0.9);

  group.userData.ivAttachments = { back, jaw: jawAnchor };

  torso.onBeforeRender = () => {
    const action = animation === undefined ? "idle" : animation.action;
    const speed = animation === undefined ? 0 : Math.abs(animation.speed);
    const event = animation === undefined ? undefined : animation.event;
    const stride = action === "run"
      ? 0.6
      : action === "walk"
        ? 0.32 + Math.min(0.15, speed * 0.04)
        : 0;
    body.position.y = action === "run" ? 0.035 : action === "walk" ? 0.015 : 0;
    body.rotation.x = action === "run" ? -0.05 : action === "walk" ? -0.02 : 0;
    head.rotation.x = action === "run" ? -0.08 : 0;
    jaw.rotation.x = 0;
    tail.rotation.x = 0;
    legFL.rotation.x = stride;
    legRR.rotation.x = stride;
    legFR.rotation.x = -stride;
    legRL.rotation.x = -stride;
    if (action === "jump") {
      body.position.y = 0.04;
      legFL.rotation.x = -0.5;
      legFR.rotation.x = -0.5;
      legRL.rotation.x = 0.55;
      legRR.rotation.x = 0.55;
      head.rotation.x = -0.16;
      tail.rotation.x = 0.25;
    } else if (action === "fall") {
      body.position.y = 0.02;
      legFL.rotation.x = -0.3;
      legFR.rotation.x = -0.3;
      legRL.rotation.x = 0.35;
      legRR.rotation.x = 0.35;
      head.rotation.x = 0.1;
      tail.rotation.x = 0.4;
    } else if (action === "attack") {
      body.position.y = 0.02;
      body.rotation.x = -0.04;
      legFL.rotation.x = -0.3;
      legFR.rotation.x = -0.3;
      legRL.rotation.x = 0.3;
      legRR.rotation.x = 0.3;
      head.rotation.x = 0.16;
      jaw.rotation.x = 0.25;
      tail.rotation.x = 0.15;
    }
    if (event === "damaged") {
      head.rotation.x = -0.16;
      jaw.rotation.x = 0.08;
      tail.rotation.x = -0.3;
    } else if (event === "died") {
      body.rotation.x = 0.1;
      head.rotation.x = 0.3;
      jaw.rotation.x = 0.12;
      tail.rotation.x = -0.45;
    }
  };

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
