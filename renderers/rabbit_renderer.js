// Visual catalog rabbit: soft rounded body, long ears and a compact tail.
({ THREE, shared, animation }) => {
  const group = new THREE.Group();
  const body = new THREE.Group();
  body.name = "body";
  group.add(body);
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

  const add = (parent, geometry, material, x, y, z, rx, ry, rz, sx, sy, sz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.scale.set(sx || 1, sy || 1, sz || 1);
    parent.add(mesh);
    return mesh;
  };

  const torso = add(body, new THREE.SphereGeometry(0.28, 8, 6), fur, 0, -0.12, -0.02, 0, 0, 0, 1, 0.9, 1.22);
  add(body, new THREE.SphereGeometry(0.2, 8, 5), belly, 0, -0.2, 0.12, 0, 0, 0, 0.85, 0.55, 1.1);

  const head = new THREE.Group();
  head.name = "head";
  head.position.set(0, 0.13, 0.26);
  body.add(head);
  add(head, new THREE.SphereGeometry(0.21, 8, 6), fur, 0, 0.03, 0.04);
  add(head, new THREE.SphereGeometry(0.13, 6, 4), fur, 0, -0.07, -0.02, 0, 0, 0, 1.2, 0.8, 1);
  add(head, new THREE.SphereGeometry(0.07, 6, 4), belly, 0, -0.11, 0.16, 0, 0, 0, 1, 0.8, 0.8);

  const earL = new THREE.Group();
  earL.name = "ear_l";
  earL.position.set(-0.09, 0.14, 0);
  head.add(earL);
  add(earL, new THREE.CapsuleGeometry(0.055, 0.28, 2, 5), fur, 0, 0.19, 0, -0.12, 0, -0.12);
  add(earL, new THREE.CapsuleGeometry(0.025, 0.2, 2, 4), inner, 0, 0.19, 0.05, -0.12, 0, -0.12);

  const earR = new THREE.Group();
  earR.name = "ear_r";
  earR.position.set(0.09, 0.14, 0);
  head.add(earR);
  add(earR, new THREE.CapsuleGeometry(0.055, 0.28, 2, 5), fur, 0, 0.19, 0, -0.12, 0, 0.12);
  add(earR, new THREE.CapsuleGeometry(0.025, 0.2, 2, 4), inner, 0, 0.19, 0.05, -0.12, 0, 0.12);

  add(head, new THREE.SphereGeometry(0.037, 6, 4), eye, -0.075, 0.07, 0.21);
  add(head, new THREE.SphereGeometry(0.037, 6, 4), eye, 0.075, 0.07, 0.21);
  add(head, new THREE.SphereGeometry(0.027, 4, 3), nose, 0, -0.01, 0.24);

  const legL = new THREE.Group();
  legL.name = "leg_l";
  legL.position.set(-0.13, -0.17, 0.16);
  body.add(legL);
  add(legL, new THREE.BoxGeometry(0.13, 0.08, 0.24), fur, 0, -0.14, 0);

  const legR = new THREE.Group();
  legR.name = "leg_r";
  legR.position.set(0.13, -0.17, 0.16);
  body.add(legR);
  add(legR, new THREE.BoxGeometry(0.13, 0.08, 0.24), fur, 0, -0.14, 0);

  const tail = new THREE.Group();
  tail.name = "tail";
  tail.position.set(0, -0.05, -0.34);
  body.add(tail);
  add(tail, new THREE.SphereGeometry(0.09, 6, 4), belly, 0, 0, -0.04);

  torso.onBeforeRender = () => {
    const action = animation === undefined ? "idle" : animation.action;
    const speed = animation === undefined ? 0 : Math.abs(animation.speed);
    const event = animation === undefined ? undefined : animation.event;
    const stride = action === "run"
      ? 0.6
      : action === "walk"
        ? 0.32 + Math.min(0.16, speed * 0.04)
        : 0;
    body.position.y = action === "run" ? 0.035 : action === "walk" ? 0.015 : 0;
    body.rotation.x = action === "run" ? -0.06 : action === "walk" ? -0.02 : 0;
    head.rotation.x = 0;
    earL.rotation.set(0, 0, 0);
    earR.rotation.set(0, 0, 0);
    tail.rotation.x = 0;
    legL.rotation.x = stride;
    legR.rotation.x = -stride;
    if (action === "jump") {
      body.position.y = 0.06;
      legL.rotation.x = -0.6;
      legR.rotation.x = -0.6;
      earL.rotation.x = -0.25;
      earR.rotation.x = -0.25;
      tail.rotation.x = 0.35;
    } else if (action === "fall") {
      body.position.y = 0.02;
      legL.rotation.x = 0.25;
      legR.rotation.x = 0.25;
      earL.rotation.x = 0.15;
      earR.rotation.x = 0.15;
      tail.rotation.x = 0.45;
    } else if (action === "attack") {
      head.rotation.x = 0.15;
      earL.rotation.x = -0.2;
      earR.rotation.x = -0.2;
      tail.rotation.x = 0.2;
    }
    if (event === "damaged") {
      head.rotation.x = 0.28;
      earL.rotation.z = -0.45;
      earR.rotation.z = 0.45;
      tail.rotation.x = 0.2;
    } else if (event === "died") {
      body.rotation.x = 0.12;
      head.rotation.x = 0.35;
      earL.rotation.z = -0.55;
      earR.rotation.z = 0.55;
      tail.rotation.x = -0.25;
    }
  };

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
