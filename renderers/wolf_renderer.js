// Visual catalog wolf: layered low-poly body with light chest and belly, a
// tapered muzzle, upright ears, amber eyes and a bushy raised tail. The
// transform is the collider centre; feet sit just above -0.6.
({ THREE, shared, animation }) => {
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

  const part = (parent, geometry, material, x, y, z, rx, ry, rz, sx, sy, sz) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.scale.set(sx || 1, sy || 1, sz || 1);
    parent.add(mesh);
    return mesh;
  };

  // Static torso, barrel and ruff stay on the root. The barrel is registered
  // first so its onBeforeRender hook updates the part groups before drawing.
  const torso = part(group, new THREE.CapsuleGeometry(0.22, 0.36, 3, 7), fur, 0, -0.11, 0, Math.PI / 2, 0, 0);
  part(group, new THREE.SphereGeometry(0.25, 8, 6), fur, 0, -0.1, 0.27, 0, 0, 0, 1, 0.9, 1.15);
  part(group, new THREE.SphereGeometry(0.245, 8, 6), fur, 0, -0.11, -0.25, 0, 0, 0, 1.02, 0.94, 1.12);
  part(group, new THREE.SphereGeometry(0.205, 8, 5), belly, 0, -0.255, 0.09, 0, 0, 0, 0.84, 0.55, 1.5);
  part(group, new THREE.SphereGeometry(0.18, 8, 5), ruff, 0, -0.1, 0.44, 0, 0, 0, 0.72, 0.92, 0.58);

  // Neck and broad head with a tapered muzzle pivot around the neck joint.
  const head = new THREE.Group();
  head.name = "head";
  head.position.set(0, 0.04, 0.5);
  part(head, new THREE.SphereGeometry(0.16, 8, 6), fur, 0, 0, 0, 0, 0, 0, 0.92, 0.92, 1.15);
  part(head, new THREE.SphereGeometry(0.225, 8, 6), fur, 0, 0.12, 0.16, 0, 0, 0, 1.08, 0.94, 1);
  part(head, new THREE.CylinderGeometry(0.06, 0.12, 0.28, 6), muzzleMat, 0, 0.06, 0.36, Math.PI / 2, 0, 0);
  part(head, new THREE.CylinderGeometry(0.05, 0.095, 0.22, 6), muzzleMat, 0, -0.015, 0.32, Math.PI / 2, 0, 0);
  part(head, new THREE.SphereGeometry(0.066, 6, 4), nose, 0, 0.07, 0.49, 0, 0, 0, 1.15, 0.78, 0.75);
  part(head, new THREE.BoxGeometry(0.1, 0.022, 0.06), nose, 0, 0.005, 0.38);

  // Upright ears with inner ear colour, brows and dark-rimmed eyes.
  part(head, new THREE.ConeGeometry(0.08, 0.22, 4), fur, -0.14, 0.38, 0.11, -0.12, 0, 0.14);
  part(head, new THREE.ConeGeometry(0.08, 0.22, 4), fur, 0.14, 0.38, 0.11, -0.12, 0, -0.14);
  part(head, new THREE.ConeGeometry(0.042, 0.14, 4), innerEar, -0.14, 0.37, 0.15, -0.12, 0, 0.14);
  part(head, new THREE.ConeGeometry(0.042, 0.14, 4), innerEar, 0.14, 0.37, 0.15, -0.12, 0, -0.14);
  part(head, new THREE.BoxGeometry(0.11, 0.032, 0.05), darkFur, -0.095, 0.235, 0.32, 0, 0, -0.25);
  part(head, new THREE.BoxGeometry(0.11, 0.032, 0.05), darkFur, 0.095, 0.235, 0.32, 0, 0, 0.25);
  part(head, new THREE.SphereGeometry(0.045, 6, 4), darkFur, -0.09, 0.18, 0.34, 0, 0, 0, 0.9, 0.9, 0.55);
  part(head, new THREE.SphereGeometry(0.045, 6, 4), darkFur, 0.09, 0.18, 0.34, 0, 0, 0, 0.9, 0.9, 0.55);
  part(head, new THREE.SphereGeometry(0.03, 6, 4), eye, -0.09, 0.18, 0.362);
  part(head, new THREE.SphereGeometry(0.03, 6, 4), eye, 0.09, 0.18, 0.362);
  part(head, new THREE.SphereGeometry(0.015, 4, 3), pupil, -0.09, 0.18, 0.385);
  part(head, new THREE.SphereGeometry(0.015, 4, 3), pupil, 0.09, 0.18, 0.385);
  group.add(head);

  // Four leg groups pivot at the shoulder or haunch so the gait swings the
  // whole leg and paw.
  const legFL = new THREE.Group();
  legFL.name = "leg_fl";
  legFL.position.set(-0.155, -0.23, 0.34);
  part(legFL, new THREE.SphereGeometry(0.1, 6, 5), fur, 0, 0, 0, 0, 0, 0, 0.85, 1.15, 1);
  part(legFL, new THREE.CapsuleGeometry(0.052, 0.28, 2, 5), fur, -0.01, -0.155, 0.03);
  part(legFL, new THREE.SphereGeometry(0.075, 6, 4), darkFur, -0.01, -0.315, 0.065, 0, 0, 0, 1, 0.62, 1.25);
  group.add(legFL);

  const legFR = new THREE.Group();
  legFR.name = "leg_fr";
  legFR.position.set(0.155, -0.23, 0.34);
  part(legFR, new THREE.SphereGeometry(0.1, 6, 5), fur, 0, 0, 0, 0, 0, 0, 0.85, 1.15, 1);
  part(legFR, new THREE.CapsuleGeometry(0.052, 0.28, 2, 5), fur, 0.01, -0.155, 0.03);
  part(legFR, new THREE.SphereGeometry(0.075, 6, 4), darkFur, 0.01, -0.315, 0.065, 0, 0, 0, 1, 0.62, 1.25);
  group.add(legFR);

  const legRL = new THREE.Group();
  legRL.name = "leg_rl";
  legRL.position.set(-0.165, -0.25, -0.34);
  part(legRL, new THREE.SphereGeometry(0.145, 7, 5), fur, 0, 0, 0, 0, 0, 0, 0.8, 1.15, 1.15);
  part(legRL, new THREE.CapsuleGeometry(0.057, 0.27, 2, 5), fur, -0.01, -0.14, -0.02);
  part(legRL, new THREE.SphereGeometry(0.075, 6, 4), darkFur, -0.01, -0.295, -0.055, 0, 0, 0, 1, 0.62, 1.25);
  group.add(legRL);

  const legRR = new THREE.Group();
  legRR.name = "leg_rr";
  legRR.position.set(0.165, -0.25, -0.34);
  part(legRR, new THREE.SphereGeometry(0.145, 7, 5), fur, 0, 0, 0, 0, 0, 0, 0.8, 1.15, 1.15);
  part(legRR, new THREE.CapsuleGeometry(0.057, 0.27, 2, 5), fur, 0.01, -0.14, -0.02);
  part(legRR, new THREE.SphereGeometry(0.075, 6, 4), darkFur, 0.01, -0.295, -0.055, 0, 0, 0, 1, 0.62, 1.25);
  group.add(legRR);

  // Bushy tail group pivots at the rump and curves up with a dark tip.
  const tail = new THREE.Group();
  tail.name = "tail";
  tail.position.set(0, 0.01, -0.56);
  part(tail, new THREE.SphereGeometry(0.085, 6, 5), fur, 0, 0, 0, 0, 0, 0, 0.9, 1, 1.1);
  part(tail, new THREE.CapsuleGeometry(0.072, 0.22, 3, 6), fur, 0, 0.08, -0.12, -0.6, 0, 0);
  part(tail, new THREE.SphereGeometry(0.058, 6, 4), darkFur, 0, 0.22, -0.22, 0, 0, 0, 0.9, 1.1, 0.9);
  group.add(tail);

  // Renderer-owned animation reads the mutable engine animation input in its
  // own onBeforeRender hook. The engine never calls the renderer per frame.
  torso.onBeforeRender = () => {
    const action = animation === undefined ? "idle" : animation.action;
    const speed = animation === undefined ? 0 : Math.abs(animation.speed);
    const event = animation === undefined ? undefined : animation.event;
    const stride = action === "run"
      ? 0.65
      : action === "walk"
        ? 0.35 + Math.min(0.15, speed * 0.04)
        : 0;
    legFL.rotation.x = stride;
    legRR.rotation.x = stride;
    legFR.rotation.x = -stride;
    legRL.rotation.x = -stride;
    head.rotation.x = action === "run" ? -0.12 : 0;
    tail.rotation.x = action === "walk" ? -0.1 : action === "run" ? -0.25 : 0;
    if (action === "jump") {
      legFL.rotation.x = -0.5;
      legFR.rotation.x = -0.5;
      legRL.rotation.x = 0.55;
      legRR.rotation.x = 0.55;
      head.rotation.x = -0.18;
      tail.rotation.x = 0.3;
    } else if (action === "fall") {
      legFL.rotation.x = -0.3;
      legFR.rotation.x = -0.3;
      legRL.rotation.x = 0.35;
      legRR.rotation.x = 0.35;
      head.rotation.x = 0.12;
      tail.rotation.x = 0.45;
    } else if (action === "attack") {
      legFL.rotation.x = -0.35;
      legFR.rotation.x = -0.35;
      legRL.rotation.x = 0.3;
      legRR.rotation.x = 0.3;
      head.rotation.x = 0.32;
      tail.rotation.x = 0.35;
    }
    if (event === "damaged") {
      head.rotation.x = -0.22;
      tail.rotation.x = -0.35;
    } else if (event === "died") {
      head.rotation.x = 0.4;
      tail.rotation.x = -0.5;
    }
  };

  group.position.set(shared.x, shared.y, shared.z);
  group.rotation.y = shared.facing;
  return group;
}
