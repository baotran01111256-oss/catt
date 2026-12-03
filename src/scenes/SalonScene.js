import Phaser from "phaser";
import { chime, pop, tone } from "../audio.js";
import { makeButton } from "../art.js";
import {
  createCatRig,
  createCustomerRig,
  keepPawUpright,
  setCatExpression,
  solveArmIK,
  startCatLife
} from "../rigs.js";

const W = 1100;
const H = 720;
const FLOOR = 590;

export class SalonScene extends Phaser.Scene {
  constructor() {
    super("Salon");
  }

  init(data) {
    this.catName = data.catName || "Bơ";
  }

  create() {
    this.cameras.main.setBackgroundColor("#f4e8d5");
    this.walk = null;
    this.pawBase = { x: 900, y: 445 };
    this.pawDab = 0;
    this.catArmActive = false;
    this.sequenceStarted = false;

    this.drawRoom();
    this.createMirror();
    this.createCharacters();
    this.createHud();
    this.syncUiCamera();
    this.startSequence();
  }

  drawRoom() {
    const g = this.add.graphics().setDepth(-10);
    g.fillStyle(0xf4e8d5, 1);
    g.fillRect(0, 0, W, H);
    g.fillStyle(0xfff7e7, 0.72);
    g.fillCircle(180, 70, 350);

    // Cửa sổ lớn và nắng xiên.
    g.fillStyle(0xfffbf1, 1);
    g.fillRoundedRect(58, 102, 306, 276, 70);
    g.fillStyle(0xc9dfe2, 1);
    g.fillRoundedRect(72, 116, 278, 248, 58);
    g.fillStyle(0xf4d788, 0.95);
    g.fillCircle(282, 174, 36);
    g.fillStyle(0xe6efd8, 1);
    g.fillEllipse(160, 348, 236, 92);
    g.fillStyle(0xfffbf1, 0.95);
    g.fillRect(205, 116, 9, 248);
    g.fillStyle(0xd7b189, 1);
    g.fillRoundedRect(46, 376, 332, 18, 9);

    const sun = this.add.graphics().setDepth(-8);
    sun.fillStyle(0xffe7ad, 0.16);
    sun.fillTriangle(270, 210, 590, 590, 80, 590);

    // Kệ gỗ và vài món đồ cùng bảng màu.
    g.fillStyle(0xb78e68, 1);
    g.fillRoundedRect(66, 432, 258, 13, 7);
    g.fillStyle(0x7f9b83, 1);
    g.fillRoundedRect(91, 383, 27, 49, 8);
    g.fillStyle(0xd98368, 1);
    g.fillRoundedRect(137, 394, 34, 38, 9);
    g.fillStyle(0xe4b85f, 1);
    g.fillRoundedRect(192, 374, 24, 58, 8);
    g.fillStyle(0xf5e7ce, 1);
    g.fillRoundedRect(237, 393, 44, 39, 10);

    // Sàn gỗ, thảm và chân tường.
    g.fillStyle(0xd8bd98, 1);
    g.fillRect(0, FLOOR, W, H - FLOOR);
    g.fillStyle(0xc5a580, 0.55);
    for (let x = 0; x < W; x += 92) g.fillRect(x, FLOOR, 3, H - FLOOR);
    g.fillStyle(0xb78e68, 1);
    g.fillRect(0, FLOOR - 9, W, 10);
    g.fillStyle(0xead9bd, 1);
    g.fillEllipse(570, 652, 590, 104);
    g.lineStyle(4, 0xd3b995, 0.7);
    g.strokeEllipse(570, 652, 540, 78);

    // Cây xanh bên trái.
    g.fillStyle(0xb97868, 1);
    g.fillRoundedRect(53, 494, 80, 88, 18);
    g.fillStyle(0x7f9b83, 1);
    g.fillEllipse(67, 474, 56, 104);
    g.fillEllipse(111, 454, 64, 116);
    g.fillEllipse(141, 486, 52, 92);
    g.fillStyle(0x9db184, 1);
    g.fillEllipse(89, 445, 45, 82);

    // Bàn trang điểm đứng sau nhân vật; phần dưới che chân ghế đúng lớp.
    this.chair = this.add.image(540, 320, "chair").setOrigin(0).setDepth(2);
    this.vanity = this.add.image(560, 350, "vanity").setScale(1.05).setOrigin(0).setDepth(6);

    this.cleanser = this.add.image(916, 403, "cleanser").setScale(0.44).setDepth(7);
    this.puffHome = { x: 856, y: 421 };
    this.puff = this.add.image(this.puffHome.x, this.puffHome.y, "puff")
      .setScale(0.46)
      .setDepth(8);

    const foreground = this.add.graphics().setDepth(9);
    foreground.fillStyle(0x6f8c75, 1);
    foreground.fillEllipse(1068, 534, 96, 36);
    foreground.fillEllipse(1038, 496, 66, 32);
    foreground.fillStyle(0xb97868, 1);
    foreground.fillRoundedRect(1018, 530, 90, 70, 18);
  }

  createMirror() {
    const x = 565;
    const y = 105;
    const width = 390;
    const height = 330;
    this.mirror = { x, y, width, height, cx: x + width / 2, bottom: y + height };

    const glass = this.add.graphics().setDepth(0);
    glass.fillStyle(0xbfd8d8, 1);
    glass.fillRoundedRect(x, y, width, height, 54);
    glass.fillStyle(0xe8efdf, 0.52);
    glass.fillRoundedRect(x + 12, y + 12, width - 24, height - 24, 44);
    glass.fillStyle(0xffffff, 0.16);
    glass.fillTriangle(x + 32, y + 20, x + 150, y + 20, x + 36, y + 260);

    // Gương mặt trong gương có cả vai và thân áo, không phải một cái đầu tách rời.
    this.reflectionFace = this.add.image(this.mirror.cx, y + height - 4, "customer-face-front")
      .setOrigin(0.5, 1)
      .setScale(0.9)
      .setDepth(1);
    this.time.addEvent({
      delay: 2900,
      loop: true,
      callback: () => {
        if (this.reflectionFace.texture.key !== "customer-face-front") return;
        this.reflectionFace.setTexture("customer-face-blink");
        this.time.delayedCall(130, () => {
          if (this.reflectionFace.texture.key === "customer-face-blink") {
            this.reflectionFace.setTexture("customer-face-front");
          }
        });
      }
    });

    this.foam = this.add.container(0, 0).setDepth(2);
    this.foamDots = [
      this.makeFoamPatch(814, 316),
      this.makeFoamPatch(799, 344),
      this.makeFoamPatch(831, 349)
    ];

    this.reflectionPaw = this.add.container(882, 370).setDepth(3).setAlpha(0);
    this.reflectionPawInner = this.add.container(0, 0);
    const reflectedForearm = this.add.image(8, 4, "cat-forearm")
      .setScale(0.82)
      .setOrigin(0.5, 0)
      .setRotation(-1.02);
    const reflectedPaw = this.add.image(0, 0, "cat-paw").setScale(0.72);
    const reflectedPuff = this.add.image(-58, -38, "puff").setScale(0.64);
    const wristBand = this.add.graphics();
    wristBand.lineStyle(7, 0xd98368, 1);
    wristBand.lineBetween(-19, 12, 18, 22);
    this.reflectionPawInner.add([reflectedForearm, reflectedPaw, reflectedPuff, wristBand]);
    this.reflectionPaw.add(this.reflectionPawInner);

    const frame = this.add.graphics().setDepth(4);
    frame.lineStyle(17, 0xa57655, 1);
    frame.strokeRoundedRect(x - 7, y - 7, width + 14, height + 14, 60);
    frame.lineStyle(5, 0xe4b85f, 0.95);
    frame.strokeRoundedRect(x - 15, y - 15, width + 30, height + 30, 68);
    frame.fillStyle(0xe4b85f, 1);
    frame.fillCircle(x + width / 2, y - 16, 10);
    frame.fillCircle(x - 15, y + height / 2, 8);
    frame.fillCircle(x + width + 15, y + height / 2, 8);

    const shine = this.add.graphics().setDepth(5);
    shine.lineStyle(5, 0xffffff, 0.22);
    shine.lineBetween(x + 42, y + 40, x + 42, y + 130);
    shine.lineStyle(3, 0xffffff, 0.18);
    shine.lineBetween(x + 56, y + 42, x + 56, y + 93);
  }

  makeFoamPatch(x, y) {
    const patch = this.add.container(x, y).setAlpha(0).setScale(0.2);
    const bubbles = [
      [-16, 3, 16], [0, -7, 20], [18, 3, 15], [-5, 12, 18], [12, 14, 13]
    ];
    bubbles.forEach(([bx, by, radius]) => {
      patch.add(this.add.circle(bx, by, radius, 0xfffdf6, 0.96));
    });
    this.foam.add(patch);
    return patch;
  }

  createCharacters() {
    this.customerShadow = this.add.ellipse(-90, FLOOR + 4, 126, 24, 0x6f573e, 0.18).setDepth(1);
    this.catShadow = this.add.ellipse(945, FLOOR + 8, 170, 30, 0x6f573e, 0.18).setDepth(1);

    this.customer = createCustomerRig(this, -90, FLOOR, 1);
    this.customer.root.setDepth(4);

    this.cat = createCatRig(this, 945, FLOOR + 10, 1.45);
    this.cat.root.setDepth(7);
    startCatLife(this, this.cat);
  }

  createHud() {
    this.uiRoot = this.add.container(0, 0).setScrollFactor(0).setDepth(100);

    const badge = this.add.graphics();
    badge.fillStyle(0xfffbf1, 0.93);
    badge.fillRoundedRect(18, 18, 304, 48, 24);
    badge.lineStyle(2, 0xe0d1b8, 1);
    badge.strokeRoundedRect(18, 18, 304, 48, 24);
    const title = this.add.text(36, 29, "TIỆM MÈO MỀM  ·  thử chuyển động", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "16px",
      fontStyle: "900",
      color: "#526e58"
    });

    this.soundButton = this.add.text(W - 28, 26, this.registry.get("muted") ? "♩" : "♪", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "25px",
      fontStyle: "900",
      color: "#526e58",
      backgroundColor: "#fffbf1",
      padding: { x: 13, y: 7 }
    }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
    this.soundButton.on("pointerdown", () => {
      const muted = !this.registry.get("muted");
      this.registry.set("muted", muted);
      this.soundButton.setText(muted ? "♩" : "♪");
      if (!muted) pop(this, 1);
    });

    const replay = this.add.text(W - 88, 29, "↻", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "27px",
      fontStyle: "900",
      color: "#526e58",
      backgroundColor: "#fffbf1",
      padding: { x: 13, y: 5 }
    }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
    replay.on("pointerdown", () => this.scene.restart({ catName: this.catName }));

    this.speech = this.add.container(28, 84);
    const speechBg = this.add.graphics();
    speechBg.fillStyle(0xfffdf8, 0.96);
    speechBg.fillRoundedRect(0, 0, 438, 91, 22);
    speechBg.lineStyle(2, 0xe4d7c2, 1);
    speechBg.strokeRoundedRect(0, 0, 438, 91, 22);
    this.speechName = this.add.text(20, 11, this.catName, {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "15px",
      fontStyle: "900",
      color: "#7f9b83"
    });
    this.speechText = this.add.text(20, 37, "", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "19px",
      fontStyle: "700",
      color: "#454139",
      wordWrap: { width: 400 }
    });
    this.speech.add([speechBg, this.speechName, this.speechText]);
    this.speech.setAlpha(0);

    this.caption = this.add.text(W / 2, H - 35, "", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "19px",
      fontStyle: "800",
      color: "#fffaf2",
      backgroundColor: "#526e58",
      padding: { x: 20, y: 10 }
    }).setOrigin(0.5);

    this.uiRoot.add([
      badge, title, this.soundButton, replay, this.speech, this.caption
    ]);
  }

  syncUiCamera() {
    const zoom = this.cameras.main.zoom;
    const inverse = 1 / zoom;
    this.uiRoot.setScale(inverse);
    this.uiRoot.setPosition(
      this.scale.width / 2 * (1 - inverse),
      this.scale.height / 2 * (1 - inverse)
    );
  }

  say(text, speaker = this.catName) {
    this.speechName.setText(speaker);
    this.speechText.setText(text);
    this.speech.setAlpha(1);
    this.speech.setScale(0.97);
    this.tweens.add({ targets: this.speech, scale: 1, duration: 170, ease: "Back.easeOut" });
  }

  setStage(text) {
    this.caption.setText(text);
    this.caption.setScale(0.96);
    this.tweens.add({ targets: this.caption, scale: 1, duration: 180, ease: "Back.easeOut" });
  }

  startSequence() {
    if (this.sequenceStarted) return;
    this.sequenceStarted = true;

    this.time.delayedCall(350, () => this.setStage("Đón khách vào tiệm"));
    this.time.delayedCall(700, () => {
      this.say("Chào Linh! Mình làm sạch thật nhẹ nhé.");
      this.startWalk();
    });

    this.time.delayedCall(5900, () => {
      this.setStage("Mời khách ngồi xuống");
      this.say("Ngồi thoải mái, lưng tựa nhẹ vào ghế.");
      this.sitDown();
    });

    this.time.delayedCall(8750, () => {
      this.setStage("Mèo lấy miếng mút bằng tay");
      this.catArmActive = true;
      this.movePawTo(900, 445, 720);
    });
    this.time.delayedCall(9520, () => this.pickUpPuff());
    this.time.delayedCall(9850, () => this.movePawTo(735, 365, 1150));

    this.time.delayedCall(11350, () => {
      this.setStage("Nhìn vào gương để thấy thao tác");
      this.focusMirror();
    });

    this.time.delayedCall(13300, () => {
      this.setStage("Chấm bọt lên má bằng miếng mút");
      this.reflectionPaw.setAlpha(1);
    });
    this.time.delayedCall(13800, () => this.dabAt(0));
    this.time.delayedCall(15100, () => this.dabAt(1));
    this.time.delayedCall(16400, () => this.dabAt(2));
    this.time.delayedCall(17800, () => this.dabAt(1, true));
    this.time.delayedCall(18700, () => this.dabAt(0, true));

    this.time.delayedCall(20100, () => this.finishCare());
    this.time.delayedCall(22400, () => {
      this.setStage("Nhẹ nhàng là đủ");
      this.focusWide();
    });
    this.time.delayedCall(24600, () => this.showReplay());
  }

  startWalk() {
    this.walk = {
      start: this.time.now,
      duration: 5000,
      from: -90,
      to: 575,
      step: 0
    };
  }

  updateWalk(time) {
    if (!this.walk) return;
    const t = Phaser.Math.Clamp((time - this.walk.start) / this.walk.duration, 0, 1);
    const x = Phaser.Math.Linear(this.walk.from, this.walk.to, t);
    const phase = (x - this.walk.from) / 95 * Math.PI;
    const step = Math.floor(phase / Math.PI);
    if (step !== this.walk.step && t > 0.04 && t < 0.96) {
      this.walk.step = step;
      tone(this, 125 + (step % 2) * 14, 0.045, "sine", 0.012);
    }
    const swing = Math.sin(phase);
    const lift = Math.cos(phase);
    const c = this.customer;

    c.root.x = x;
    c.root.y = FLOOR - Math.abs(Math.cos(phase)) * 5;
    c.nearLeg.thigh.rotation = -swing * 0.46;
    c.farLeg.thigh.rotation = swing * 0.46;
    c.nearLeg.knee.rotation = 0.05 + Math.max(0, lift) * 0.55;
    c.farLeg.knee.rotation = 0.05 + Math.max(0, -lift) * 0.55;
    c.nearLeg.ankle.rotation = -(c.nearLeg.thigh.rotation + c.nearLeg.knee.rotation) * 0.78;
    c.farLeg.ankle.rotation = -(c.farLeg.thigh.rotation + c.farLeg.knee.rotation) * 0.78;
    c.torso.rotation = swing * 0.025;
    c.head.rotation = -swing * 0.025;
    c.nearArm.root.rotation = swing * 0.34;
    c.farArm.root.rotation = -swing * 0.34;
    c.nearArm.elbow.rotation = 0.14 + Math.max(0, -swing) * 0.13;
    c.farArm.elbow.rotation = 0.14 + Math.max(0, swing) * 0.13;
    this.customerShadow.x = x;
    this.customerShadow.scaleX = 1 - Math.abs(swing) * 0.08;

    if (t >= 1) {
      this.walk = null;
      this.tweens.add({
        targets: [
          c.nearLeg.thigh, c.farLeg.thigh, c.nearLeg.knee, c.farLeg.knee,
          c.nearLeg.ankle, c.farLeg.ankle, c.nearArm.root, c.farArm.root,
          c.nearArm.elbow, c.farArm.elbow, c.torso, c.head
        ],
        rotation: 0,
        duration: 240,
        ease: "Sine.easeOut"
      });
      this.tweens.add({ targets: c.root, y: FLOOR, duration: 220, ease: "Sine.easeOut" });
      setCatExpression(this.cat, "cat-head-happy");
      this.time.delayedCall(700, () => setCatExpression(this.cat, "cat-head"));
      pop(this, 1);
    }
  }

  sitDown() {
    const c = this.customer;
    this.tweens.add({ targets: c.root, x: 650, y: 654, duration: 1500, ease: "Sine.easeInOut" });
    this.tweens.add({
      targets: [c.nearLeg.thigh, c.farLeg.thigh],
      rotation: -1.45,
      duration: 1250,
      ease: "Sine.easeInOut"
    });
    this.tweens.add({
      targets: [c.nearLeg.knee, c.farLeg.knee],
      rotation: 1.5,
      duration: 1250,
      ease: "Sine.easeInOut"
    });
    this.tweens.add({
      targets: [c.nearLeg.ankle, c.farLeg.ankle],
      rotation: -0.05,
      duration: 1250,
      ease: "Sine.easeInOut"
    });
    this.tweens.add({ targets: c.torso, rotation: -0.08, duration: 900, ease: "Sine.easeInOut" });
    this.tweens.add({ targets: c.head, rotation: 0.08, duration: 900, ease: "Sine.easeInOut" });
    this.tweens.add({
      targets: [c.nearArm.root, c.farArm.root],
      rotation: -0.48,
      duration: 800,
      ease: "Sine.easeInOut"
    });
    this.tweens.add({
      targets: [c.nearArm.elbow, c.farArm.elbow],
      rotation: 0.62,
      duration: 950,
      delay: 180,
      ease: "Sine.easeInOut"
    });
    this.tweens.add({
      targets: this.customerShadow,
      x: 650,
      scaleX: 1.12,
      scaleY: 0.85,
      duration: 1200,
      ease: "Sine.easeInOut"
    });
    tone(this, 240, 0.16, "sine", 0.025);
  }

  movePawTo(x, y, duration) {
    this.pawTween?.stop();
    this.pawTween = this.tweens.add({
      targets: this.pawBase,
      x,
      y,
      duration,
      ease: "Sine.easeInOut"
    });
  }

  pickUpPuff() {
    pop(this, 2);
    this.cat.farArm.wrist.add(this.puff);
    this.puff.setPosition(-45, -25);
    this.puff.setRotation(0);
    this.puff.setScale(0.5);
    this.puff.setDepth(3);
    this.tweens.add({
      targets: this.cat.head,
      rotation: -0.07,
      duration: 350,
      yoyo: true,
      ease: "Sine.easeInOut"
    });
  }

  focusMirror() {
    this.cameras.main.pan(745, 300, 1750, "Sine.easeInOut");
    this.cameras.main.zoomTo(1.85, 1750, "Sine.easeInOut");
  }

  focusWide() {
    this.cameras.main.pan(W / 2, H / 2, 1450, "Sine.easeInOut");
    this.cameras.main.zoomTo(1, 1450, "Sine.easeInOut");
    this.tweens.add({ targets: this.reflectionPaw, alpha: 0, duration: 500 });
    this.movePawTo(900, 445, 1050);
    this.tweens.add({ targets: this.cat.head, rotation: 0, duration: 600, ease: "Sine.easeInOut" });
  }

  dabAt(index, quick = false) {
    const actualPoints = [
      { x: 735, y: 365 },
      { x: 726, y: 390 },
      { x: 746, y: 397 }
    ];
    const reflectedPoints = [
      { x: 882, y: 370 },
      { x: 866, y: 382 },
      { x: 892, y: 388 }
    ];
    this.movePawTo(actualPoints[index].x, actualPoints[index].y, quick ? 330 : 520);
    this.tweens.add({
      targets: this.reflectionPaw,
      x: reflectedPoints[index].x,
      y: reflectedPoints[index].y,
      duration: quick ? 330 : 520,
      ease: "Sine.easeInOut"
    });
    this.time.delayedCall(quick ? 280 : 450, () => {
      this.pawDab = 0;
      this.tweens.add({
        targets: this, // dùng một tween số độc lập để hai bàn tay khớp nhịp
        pawDab: 12,
        duration: 150,
        yoyo: true,
        ease: "Sine.easeOut"
      });
      this.tweens.add({
        targets: this.reflectionPawInner,
        y: 12,
        duration: 150,
        yoyo: true,
        ease: "Sine.easeOut"
      });
      const patch = this.foamDots[index];
      patch.setAlpha(1);
      patch.setScale(0.25);
      this.tweens.add({ targets: patch, scale: 1, duration: 280, ease: "Back.easeOut" });
      tone(this, 410 + index * 45, 0.08, "sine", 0.025);
    });
  }

  finishCare() {
    this.setStage("Da sạch, không căng rát");
    this.movePawTo(748, 373, 500);
    this.tweens.add({ targets: this.reflectionPaw, x: 890, y: 376, duration: 500 });
    this.foamDots.forEach((patch, index) => {
      this.time.delayedCall(index * 100, () => {
        this.tweens.add({ targets: patch, alpha: 0, scale: 1.2, duration: 520, ease: "Sine.easeInOut" });
      });
    });
    this.time.delayedCall(420, () => {
      this.reflectionFace.setTexture("customer-face-happy");
      setCatExpression(this.cat, "cat-head-happy");
      this.say("Da mình sạch mà vẫn mềm. Nhẹ nhàng là đủ!", "Linh");
      chime(this);
      this.sparkleAt(815, 320);
    });
    this.tweens.add({
      targets: this.cat.nearArm.root,
      rotation: -0.2,
      duration: 500,
      yoyo: true,
      ease: "Sine.easeInOut"
    });
  }

  sparkleAt(x, y) {
    const emitter = this.add.particles(x, y, "spark", {
      speed: { min: 40, max: 145 },
      angle: { min: 0, max: 360 },
      lifespan: { min: 450, max: 800 },
      scale: { start: 0.85, end: 0 },
      alpha: { start: 0.9, end: 0 },
      quantity: 12,
      emitting: false
    }).setDepth(8);
    emitter.explode(12);
    this.time.delayedCall(900, () => emitter.destroy());
  }

  showReplay() {
    this.setStage("Đoạn thử hoàn chỉnh · 25 giây");
    const shade = this.add.rectangle(W / 2, H / 2, W, H, 0x3d352b, 0.16);
    const panel = this.add.container(W / 2, H / 2 - 10);
    const bg = this.add.graphics();
    bg.fillStyle(0x4b3426, 0.16);
    bg.fillRoundedRect(-218, -112, 446, 242, 30);
    bg.fillStyle(0xfffaf2, 1);
    bg.fillRoundedRect(-223, -122, 446, 242, 30);
    const title = this.add.text(0, -72, "Cảm giác đã tròn hơn", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "30px",
      fontStyle: "900",
      color: "#455f4b"
    }).setOrigin(0.5);
    const note = this.add.text(0, -29, "Đi · ngồi · lấy đồ · thao tác trong gương", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "18px",
      color: "#746f64"
    }).setOrigin(0.5);
    const button = makeButton(this, 0, 55, "↻  Xem lại đoạn thử", () => {
      this.scene.restart({ catName: this.catName });
    }, { width: 265, height: 62, fontSize: "22px" });
    panel.add([bg, title, note, button]);
    panel.setScale(0.86).setAlpha(0);
    shade.setAlpha(0);
    this.uiRoot.add([shade, panel]);
    this.tweens.add({ targets: shade, alpha: 1, duration: 250 });
    this.tweens.add({ targets: panel, scale: 1, alpha: 1, duration: 300, ease: "Back.easeOut" });
  }

  update(time) {
    this.updateWalk(time);
    if (this.catArmActive) {
      solveArmIK(
        this.cat.farArm,
        { x: this.pawBase.x, y: this.pawBase.y + this.pawDab },
        -1
      );
      keepPawUpright(this.cat.farArm);
    }
    this.syncUiCamera();
  }
}
