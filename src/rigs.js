import Phaser from "phaser";
import { CUSTOMER_PART, CAT_PART } from "./vectorAssets.js";

function part(scene, key, scale) {
  return scene.add.image(0, 0, key).setScale(scale);
}

function joint(scene, x, y, radius, color) {
  const dot = scene.add.circle(x, y, radius, color, 1);
  dot.setStrokeStyle(2.5, 0x493a32, 1);
  return dot;
}

function makeArm(scene, parent, x, y, prefix, partScale, lengths) {
  const root = scene.add.container(x, y);
  const upper = part(scene, `${prefix}-upper-arm`, partScale).setOrigin(0.5, 0);
  const elbow = scene.add.container(0, lengths.upper);
  const forearm = part(scene, `${prefix}-forearm`, partScale).setOrigin(0.5, 0);
  const wrist = scene.add.container(0, lengths.forearm);
  const isCat = prefix === "cat";
  const hand = part(scene, isCat ? "cat-paw" : "customer-hand", partScale)
    .setOrigin(0.5, isCat ? 0.18 : 0);
  wrist.add(hand);
  elbow.add([forearm, wrist]);
  root.add([upper, elbow]);
  parent.add(root);
  return {
    root,
    upper,
    elbow,
    forearm,
    wrist,
    hand,
    upperLength: lengths.upper,
    forearmLength: lengths.forearm,
    isCat
  };
}

function makeLeg(scene, parent, x, y, partScale, tint) {
  const thigh = scene.add.container(x, y);
  const thighImage = part(scene, "customer-thigh", partScale).setOrigin(0.5, 0);
  const knee = scene.add.container(0, 72);
  const shinImage = part(scene, "customer-shin", partScale).setOrigin(0.5, 0);
  const ankle = scene.add.container(0, 68);
  const foot = part(scene, "customer-foot", partScale).setOrigin(0.18, 0.5);
  const kneeDot = joint(scene, 0, 0, 16, tint || 0xb7a78f);
  if (tint) {
    thighImage.setTint(tint);
    shinImage.setTint(tint);
    foot.setTint(tint);
  }
  ankle.add(foot);
  knee.add([shinImage, ankle, kneeDot]);
  thigh.add([thighImage, knee]);
  parent.add(thigh);
  return { thigh, thighImage, knee, shinImage, ankle, foot, kneeDot };
}

export function createCustomerRig(scene, x, y, scale = 1) {
  const root = scene.add.container(x, y).setScale(scale);
  const p = CUSTOMER_PART;

  const farArm = makeArm(scene, root, -29, -238, "customer", p, { upper: 68, forearm: 62 });
  const farLeg = makeLeg(scene, root, -17, -152, p, 0xc2b09a);
  const torso = part(scene, "customer-torso", p).setPosition(0, -202);
  const nearLeg = makeLeg(scene, root, 18, -152, p);
  const nearArm = makeArm(scene, root, 34, -238, "customer", p, { upper: 68, forearm: 62 });
  const head = part(scene, "customer-head-side", p).setPosition(0, -250).setOrigin(0.5, 1);

  // Thứ tự lớp là một phần của rig: chi xa -> thân -> chi gần -> đầu.
  root.removeAll();
  root.add([farLeg.thigh, farArm.root, torso, nearLeg.thigh, nearArm.root, head]);

  const shoulderNear = joint(scene, 34, -238, 15, 0xf3c6a4);
  const shoulderFar = joint(scene, -29, -238, 14, 0xd6bda7);
  root.addAt(shoulderFar, 2);
  root.addAt(shoulderNear, 4);

  return {
    root,
    torso,
    head,
    farArm,
    nearArm,
    farLeg,
    nearLeg,
    shoulderNear,
    shoulderFar,
    baseScale: scale,
    walkPhase: 0
  };
}

export function createCatRig(scene, x, y, scale = 1) {
  const root = scene.add.container(x, y).setScale(scale);
  const p = CAT_PART;

  const tail = part(scene, "cat-tail", p).setPosition(-58, -118).setOrigin(0.5, 0);
  const farArm = makeArm(scene, root, -48, -112, "cat", p, { upper: 66, forearm: 56 });
  const body = part(scene, "cat-body", p).setPosition(0, -66);
  const head = part(scene, "cat-head", p).setPosition(0, -126).setOrigin(0.5, 1);
  const nearArm = makeArm(scene, root, 52, -112, "cat", p, { upper: 66, forearm: 56 });

  root.removeAll();
  root.add([tail, farArm.root, body, head, nearArm.root]);

  const shoulderNear = joint(scene, 52, -112, 14, 0xf1d3aa);
  const shoulderFar = joint(scene, -48, -112, 13, 0xd8ba93);
  root.addAt(shoulderFar, 2);
  root.addAt(shoulderNear, 4);

  return {
    root,
    tail,
    body,
    head,
    farArm,
    nearArm,
    shoulderNear,
    shoulderFar,
    baseScale: scale,
    blinkTimer: null
  };
}

export function setCatExpression(rig, key) {
  if (rig.head.texture.key !== key) rig.head.setTexture(key);
}

export function startCatLife(scene, rig) {
  scene.tweens.add({
    targets: rig.body,
    scaleY: rig.body.scaleY * 1.018,
    scaleX: rig.body.scaleX * 0.992,
    duration: 1500,
    yoyo: true,
    repeat: -1,
    ease: "Sine.easeInOut"
  });
  scene.tweens.add({
    targets: rig.head,
    y: rig.head.y - 3,
    duration: 1500,
    yoyo: true,
    repeat: -1,
    ease: "Sine.easeInOut"
  });
  scene.tweens.add({
    targets: rig.tail,
    rotation: { from: -0.09, to: 0.11 },
    duration: 1850,
    yoyo: true,
    repeat: -1,
    ease: "Sine.easeInOut"
  });
  rig.blinkTimer = scene.time.addEvent({
    delay: 2700,
    loop: true,
    callback: () => {
      if (!rig.root.active) return;
      const previous = rig.head.texture.key;
      if (previous !== "cat-head") return;
      rig.head.setTexture("cat-head-blink");
      scene.time.delayedCall(120, () => {
        if (rig.head.active && rig.head.texture.key === "cat-head-blink") rig.head.setTexture(previous);
      });
    }
  });
}

export function solveArmIK(arm, target, bend = 1) {
  const matrix = arm.root.getWorldTransformMatrix();
  const shoulder = matrix.transformPoint(0, 0);
  const unit = matrix.transformPoint(0, 1);
  const worldScale = Math.max(0.001, Math.hypot(unit.x - shoulder.x, unit.y - shoulder.y));
  const upper = arm.upperLength * worldScale;
  const lower = arm.forearmLength * worldScale;
  const dx = target.x - shoulder.x;
  const dy = target.y - shoulder.y;
  const distance = Phaser.Math.Clamp(Math.hypot(dx, dy), 8, upper + lower - 1);
  const base = Math.atan2(dy, dx);
  const cosine = Phaser.Math.Clamp(
    (upper * upper + distance * distance - lower * lower) / (2 * upper * distance),
    -1,
    1
  );
  const upperAngle = base + Math.acos(cosine) * bend;
  const elbowX = shoulder.x + Math.cos(upperAngle) * upper;
  const elbowY = shoulder.y + Math.sin(upperAngle) * upper;
  const lowerAngle = Math.atan2(target.y - elbowY, target.x - elbowX);
  arm.root.rotation = upperAngle - Math.PI / 2;
  arm.elbow.rotation = lowerAngle - upperAngle;
  return { shoulder, elbow: { x: elbowX, y: elbowY }, upperAngle, lowerAngle, worldScale };
}

export function keepPawUpright(arm) {
  arm.wrist.rotation = -(arm.root.rotation + arm.elbow.rotation);
}

export function worldPoint(gameObject, x = 0, y = 0) {
  return gameObject.getWorldTransformMatrix().transformPoint(x, y);
}
