import Phaser from "phaser";
import { drawShopBackground, makeButton, addSparkles } from "../art.js";
import { chime, pop, splash, tone } from "../audio.js";

export class ShopScene extends Phaser.Scene {
  constructor() {
    super("Shop");
  }

  init(data) {
    this.catId = data.catId || "bo";
    this.catName = data.catName || "Bơ";
  }

  create() {
    this.width = this.scale.width;
    this.height = this.scale.height;
    this.phase = "intro";
    this.pumps = 0;
    this.foamBlobs = [];
    this.zones = [];
    this.rubbing = false;
    this.reward = 0;

    drawShopBackground(this);
    this.createAmbience();
    this.createHUD();
    this.createSpeech();

    const catScale = Math.min(this.width / 1700, this.height / 1700);
    this.catScale = catScale;
    this.cat = this.add.image(this.width * 0.18, this.height * 0.72, `cat-${this.catId}`)
      .setScale(catScale)
      .setDepth(3);
    this.startCatIdle(this.cat.y);

    this.add.ellipse(this.width * 0.18, this.height * 0.72 + 135 * catScale, 150 * catScale, 30 * catScale, 0x6f573e, 0.16).setDepth(1);

    const bodyScale = (this.height * 0.36) / 710;
    this.customer = this.add.image(this.width + 120, this.height * 0.72, "customer-body")
      .setScale(bodyScale)
      .setDepth(3);

    this.instruction = this.add.text(this.width / 2, this.height * 0.955, "Linh đang đến tiệm…", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: `${Math.max(17, Math.round(this.height * 0.022))}px`,
      fontStyle: "700",
      color: "#fffaf2",
      backgroundColor: "#526e58",
      padding: { x: 18, y: 10 }
    }).setOrigin(0.5).setDepth(25);

    this.tweens.add({
      targets: this.customer,
      x: this.width * 0.77,
      duration: 1250,
      ease: "Sine.easeOut"
    });
    this.tweens.add({
      targets: this.customer,
      y: this.customer.y - 8,
      duration: 240,
      yoyo: true,
      repeat: 4,
      ease: "Sine.easeInOut"
    });

    this.time.delayedCall(650, () => this.say("Chào bạn! Mình muốn bắt đầu skincare nhưng hơi ngại…", "Linh"));
    this.time.delayedCall(1300, () => this.showOrder());
    this.time.delayedCall(2900, () => this.startPrep());

    this.input.on("pointerdown", this.handlePointerDown, this);
    this.input.on("pointermove", this.handlePointerMove, this);
    this.input.on("pointerup", this.handlePointerUp, this);
  }

  createAmbience() {
    const motes = this.add.particles(0, 0, "spark", {
      x: { min: 0, max: this.width },
      y: { min: 0, max: this.height * 0.75 },
      speedY: { min: -8, max: -20 },
      speedX: { min: -5, max: 5 },
      lifespan: 5000,
      scale: { start: 0.35, end: 0 },
      alpha: { start: 0.2, end: 0 },
      frequency: 700,
      quantity: 1
    });
    motes.setDepth(1);
  }

  createHUD() {
    const top = 18;
    const namePlate = this.add.graphics().setDepth(30);
    namePlate.fillStyle(0xfffbf1, 0.92);
    namePlate.fillRoundedRect(16, top, 188, 52, 26);
    this.add.text(34, top + 12, `🐾 ${this.catName}`, {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "21px",
      fontStyle: "800",
      color: "#526e58"
    }).setDepth(31);

    this.rewardText = this.add.text(this.width / 2, top + 12, "✦ 0", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "23px",
      fontStyle: "900",
      color: "#72572b",
      backgroundColor: "#faf0d8",
      padding: { x: 16, y: 8 }
    }).setOrigin(0.5, 0).setDepth(31);

    this.soundButton = this.add.text(this.width - 30, top + 12, this.registry.get("muted") ? "♩" : "♪", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "25px",
      fontStyle: "900",
      color: "#526e58",
      backgroundColor: "#fffbf1",
      padding: { x: 13, y: 7 }
    }).setOrigin(1, 0).setDepth(31).setInteractive({ useHandCursor: true });
    this.soundButton.on("pointerdown", () => {
      const muted = !this.registry.get("muted");
      this.registry.set("muted", muted);
      this.soundButton.setText(muted ? "♩" : "♪");
      if (!muted) pop(this, 1);
    });

    const help = this.add.text(this.width - 92, top + 12, "?", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "24px",
      fontStyle: "900",
      color: "#526e58",
      backgroundColor: "#fffbf1",
      padding: { x: 15, y: 7 }
    }).setOrigin(1, 0).setDepth(31).setInteractive({ useHandCursor: true });
    help.on("pointerdown", () => this.showHint());
  }

  createSpeech() {
    const width = Math.min(this.width * 0.84, 760);
    const height = 112;
    this.speech = this.add.container(this.width / 2, this.height * 0.14).setDepth(25);
    const background = this.add.graphics();
    background.fillStyle(0xfffdf8, 0.97);
    background.fillRoundedRect(-width / 2, -height / 2, width, height, 24);
    background.lineStyle(2, 0xe4d7c2, 1);
    background.strokeRoundedRect(-width / 2, -height / 2, width, height, 24);
    this.speechName = this.add.text(-width / 2 + 22, -height / 2 + 12, this.catName, {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "16px",
      fontStyle: "900",
      color: "#7f9b83"
    });
    this.speechText = this.add.text(-width / 2 + 22, -height / 2 + 42, "", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: `${Math.max(19, Math.round(this.height * 0.023))}px`,
      fontStyle: "700",
      color: "#454139",
      wordWrap: { width: width - 44 }
    });
    this.speech.add([background, this.speechName, this.speechText]);
    this.speech.setAlpha(0);
  }

  say(text, speaker = this.catName) {
    this.speechName.setText(speaker);
    this.speechText.setText(text);
    this.speech.setAlpha(1);
    this.speech.setScale(0.96);
    this.tweens.add({ targets: this.speech, scale: 1, duration: 180, ease: "Back.easeOut" });
  }

  setInstruction(text) {
    this.instruction.setText(text);
    this.instruction.setScale(0.96);
    this.tweens.add({ targets: this.instruction, scale: 1, duration: 160, ease: "Back.easeOut" });
  }

  startCatIdle(y) {
    this.catIdle?.stop();
    this.catSway?.stop();
    this.catIdle = this.tweens.add({
      targets: this.cat,
      y: y - 6,
      duration: 1450,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut"
    });
    this.catSway = this.tweens.add({
      targets: this.cat,
      angle: { from: -1.2, to: 1.2 },
      duration: 1900,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut"
    });
  }

  showOrder() {
    const x = this.width * 0.77;
    const y = this.height * 0.3;
    this.order = this.add.container(x, y + 40).setAlpha(0).setDepth(8);
    const bg = this.add.graphics();
    bg.fillStyle(0xfffbf1, 1);
    bg.fillRoundedRect(-102, -60, 204, 120, 20);
    bg.lineStyle(2, 0xe1d1b7, 1);
    bg.strokeRoundedRect(-102, -60, 204, 120, 20);
    const icon = this.add.text(0, -28, "🫧", { fontSize: "34px" }).setOrigin(0.5);
    const title = this.add.text(0, 10, "Làm sạch nhẹ", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "21px",
      fontStyle: "900",
      color: "#526e58"
    }).setOrigin(0.5);
    const note = this.add.text(0, 39, "Không the · Không căng rát", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "14px",
      color: "#8a7760"
    }).setOrigin(0.5);
    this.order.add([bg, icon, title, note]);
    this.tweens.add({ targets: this.order, alpha: 1, y, duration: 420, ease: "Back.easeOut" });
    pop(this, 2);
  }

  startPrep() {
    this.phase = "prep";
    this.order && this.tweens.add({ targets: this.order, alpha: 0, y: this.order.y - 20, duration: 250, onComplete: () => this.order.destroy() });
    this.tweens.add({
      targets: this.customer,
      x: this.width + 120,
      alpha: 0,
      duration: 520,
      ease: "Sine.easeIn",
      onComplete: () => this.customer.destroy()
    });

    this.catIdle?.stop();
    this.catSway?.stop();
    this.tweens.add({
      targets: this.cat,
      x: this.width * 0.13,
      y: this.height * 0.7,
      scale: this.catScale * 0.74,
      duration: 600,
      ease: "Sine.easeInOut",
      onComplete: () => this.startCatIdle(this.height * 0.7)
    });

    const faceScale = (this.height * 0.43) / 675;
    this.faceScale = faceScale;
    this.faceX = this.width * 0.57;
    this.faceY = this.height * 0.46;
    this.face = this.add.image(this.faceX, this.faceY, "face-neutral")
      .setScale(faceScale * 0.8)
      .setAlpha(0)
      .setDepth(2);
    this.tweens.add({ targets: this.face, alpha: 1, scale: faceScale, duration: 520, delay: 200, ease: "Back.easeOut" });

    this.uiScale = Math.min(this.width / 720, this.height / 900);
    this.bowlX = this.width * 0.5;
    this.bowlY = this.height * 0.85;
    this.drawBowl();
    this.createBottle();
    this.say("Mình làm một chút bọt thật mịn nhé. Chạm vào chai ba lần.");
    this.setInstruction("Chạm vào chai để tạo bọt");
  }

  drawBowl() {
    const g = this.add.graphics().setDepth(3);
    g.fillStyle(0x9a7658, 0.18);
    g.fillEllipse(this.bowlX, this.bowlY + 30 * this.uiScale, 180 * this.uiScale, 34 * this.uiScale);
    g.fillStyle(0xb97868, 1);
    g.fillEllipse(this.bowlX, this.bowlY, 160 * this.uiScale, 68 * this.uiScale);
    g.fillStyle(0xf6d9c9, 1);
    g.fillEllipse(this.bowlX, this.bowlY - 8 * this.uiScale, 140 * this.uiScale, 48 * this.uiScale);
    this.bowlFoam = this.add.container(0, 0).setDepth(4);
  }

  createBottle() {
    const x = this.width * 0.18;
    const y = this.height * 0.84;
    this.bottle = this.add.container(x, y).setDepth(6);
    const g = this.add.graphics();
    g.fillStyle(0x526e58, 1);
    g.fillRoundedRect(-35, -65, 70, 120, 18);
    g.fillStyle(0x7f9b83, 1);
    g.fillRoundedRect(-27, -55, 54, 88, 14);
    g.fillStyle(0xd7d2c6, 1);
    g.fillRoundedRect(-13, -85, 26, 24, 6);
    g.fillStyle(0x8e9288, 1);
    g.fillRoundedRect(5, -93, 37, 10, 5);
    g.fillStyle(0xf6efe3, 0.95);
    g.fillRoundedRect(-18, -28, 36, 35, 9);
    const leaf = this.add.text(0, -10, "❧", { fontSize: "25px", color: "#526e58" }).setOrigin(0.5);
    this.bottle.add([g, leaf]);
    this.bottle.setSize(105, 155);
    this.bottle.setScale(this.uiScale);
    this.bottle.setInteractive({ useHandCursor: true });
    this.bottle.on("pointerdown", () => this.pumpBottle());
    this.tweens.add({ targets: this.bottle, y: y - 6, duration: 900, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
  }

  pumpBottle() {
    if (this.phase !== "prep") return;
    this.pumps += 1;
    pop(this, this.pumps);
    this.tweens.add({
      targets: this.bottle,
      scale: this.uiScale * 0.9,
      duration: 75,
      yoyo: true,
      ease: "Sine.easeOut"
    });

    for (let i = 0; i < 4; i++) {
      const bubble = this.add.circle(
        this.bowlX + Phaser.Math.Between(-45, 45) * this.uiScale,
        this.bowlY - 18 * this.uiScale + Phaser.Math.Between(-10, 10) * this.uiScale,
        Phaser.Math.Between(12, 24) * this.uiScale,
        0xfffdf5,
        0.95
      );
      this.bowlFoam.add(bubble);
      bubble.setScale(0);
      this.tweens.add({ targets: bubble, scale: 1, duration: 220, ease: "Back.easeOut" });
    }

    if (this.pumps < 3) {
      this.setInstruction(`Bọt đang mịn dần… ${this.pumps}/3`);
      return;
    }

    this.phase = "foam-ready";
    this.bottle.disableInteractive();
    this.tweens.add({ targets: this.bottle, alpha: 0, x: this.bottle.x - 45, duration: 300 });
    this.setInstruction("Kéo cụm bọt lên mặt");
    this.say("Bọt mịn rồi. Kéo lên trán và hai má nhé.");
    this.createPuff();
  }

  createPuff() {
    this.puff = this.add.container(this.bowlX, this.bowlY - 45 * this.uiScale).setDepth(8);
    const bubbles = [
      [-27, 4, 27], [0, -7, 34], [29, 5, 26], [-7, 15, 31], [17, 18, 23]
    ];
    bubbles.forEach(([x, y, radius]) => {
      this.puff.add(this.add.circle(x * this.uiScale, y * this.uiScale, radius * this.uiScale, 0xfffdf5, 0.97));
    });
    this.puff.setSize(115 * this.uiScale, 90 * this.uiScale);
    this.puff.setInteractive({ useHandCursor: true, draggable: true });
    this.input.setDraggable(this.puff);
    this.puff.on("dragstart", () => {
      this.tweens.killTweensOf(this.puff);
      this.puff.setScale(1.08);
      pop(this, 1);
    });
    this.puff.on("drag", (pointer, dragX, dragY) => {
      this.puff.x = dragX;
      this.puff.y = dragY;
    });
    this.puff.on("dragend", () => {
      if (this.isInsideFace(this.puff.x, this.puff.y)) {
        this.puff.disableInteractive();
        this.beginApply();
      } else {
        this.tweens.add({ targets: this.puff, x: this.bowlX, y: this.bowlY - 45 * this.uiScale, scale: 1, duration: 260, ease: "Back.easeOut" });
      }
    });
    this.tweens.add({ targets: this.puff, scale: 1.06, duration: 650, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
  }

  beginApply() {
    this.phase = "apply";
    this.puff.destroy();
    this.foamLayer = this.add.container(0, 0).setDepth(4);
    this.zoneGraphics = this.add.graphics().setDepth(5);
    const faceWidth = this.face.displayWidth;
    const faceHeight = this.face.displayHeight;
    const radius = Math.max(34, faceWidth * 0.14);
    this.zones = [
      { x: this.faceX, y: this.faceY - faceHeight * 0.14, radius, progress: 0, done: false },
      { x: this.faceX - faceWidth * 0.19, y: this.faceY + faceHeight * 0.08, radius, progress: 0, done: false },
      { x: this.faceX + faceWidth * 0.19, y: this.faceY + faceHeight * 0.08, radius, progress: 0, done: false }
    ];
    this.applying = true;
    this.drawZones();
    this.say("Xoa nhẹ lên trán và hai má. Không cần chà mạnh.");
    this.setInstruction("Giữ và xoa nhẹ qua 3 vòng tròn");
  }

  drawZones() {
    if (!this.zoneGraphics) return;
    const g = this.zoneGraphics;
    g.clear();
    this.zones.forEach((zone) => {
      g.lineStyle(3, 0xffffff, zone.done ? 0.3 : 0.65);
      g.strokeCircle(zone.x, zone.y, zone.radius);
      if (zone.progress > 0) {
        g.lineStyle(6, zone.done ? 0xe4b85f : 0x7f9b83, 0.95);
        g.beginPath();
        g.arc(zone.x, zone.y, zone.radius, Phaser.Math.DegToRad(-90), Phaser.Math.DegToRad(-90 + 360 * zone.progress));
        g.strokePath();
      }
      if (zone.done) {
        g.fillStyle(0x7f9b83, 0.9);
        g.fillCircle(zone.x, zone.y, 14);
      }
    });
  }

  handlePointerDown(pointer) {
    if (this.phase !== "apply" || !this.applying) return;
    if (this.isInsideFace(pointer.x, pointer.y)) {
      this.rubbing = true;
      this.addFoam(pointer.x, pointer.y);
    }
  }

  handlePointerMove(pointer) {
    if (this.phase !== "apply" || !this.applying || !pointer.isDown) return;
    if (this.isInsideFace(pointer.x, pointer.y)) {
      this.rubbing = true;
      this.addFoam(pointer.x, pointer.y);
    } else {
      this.rubbing = false;
    }
  }

  handlePointerUp() {
    this.rubbing = false;
  }

  isInsideFace(x, y) {
    if (!this.face) return false;
    const dx = (x - this.faceX) / (this.face.displayWidth * 0.43);
    const dy = (y - this.faceY) / (this.face.displayHeight * 0.45);
    return dx * dx + dy * dy <= 1;
  }

  addFoam(x, y) {
    if (!this.lastFoam || Phaser.Math.Distance.Between(x, y, this.lastFoam.x, this.lastFoam.y) > 11) {
      this.lastFoam = { x, y };
      for (let i = 0; i < 2; i++) {
        const blob = this.add.circle(
          x + Phaser.Math.Between(-10, 10),
          y + Phaser.Math.Between(-8, 8),
          Phaser.Math.Between(10, 21) * this.uiScale,
          0xfffdf5,
          0.94
        );
        this.foamLayer.add(blob);
        this.foamBlobs.push(blob);
      }
      if (this.foamBlobs.length > 100) {
        const old = this.foamBlobs.splice(0, this.foamBlobs.length - 100);
        old.forEach((blob) => blob.destroy());
      }
    }
  }

  update(time, delta) {
    if (this.phase !== "apply" || !this.applying || !this.rubbing) return;
    const pointer = this.input.activePointer;
    let changed = false;
    this.zones.forEach((zone) => {
      if (zone.done) return;
      if (Phaser.Math.Distance.Between(pointer.x, pointer.y, zone.x, zone.y) <= zone.radius) {
        zone.progress = Math.min(1, zone.progress + delta / 600);
        changed = true;
        if (zone.progress >= 1) {
          zone.done = true;
          pop(this, 2);
          addSparkles(this, zone.x, zone.y, 6);
          this.floatText("Nhẹ nhàng ✓", zone.x, zone.y - 28, "#526e58");
        }
      }
    });
    if (changed) this.drawZones();

    if (this.zones.every((zone) => zone.done)) {
      this.applying = false;
      this.rubbing = false;
      this.setInstruction("Da đã được phủ bọt đều");
      chime(this);
      this.time.delayedCall(650, () => this.startRinse());
    }
  }

  startRinse() {
    this.phase = "rinse";
    this.zoneGraphics?.clear();
    this.say("Bọt đã phủ đều. Giờ mình rửa sạch nhé.");
    this.setInstruction("Kéo giọt nước lên mặt");
    const x = this.width * 0.83;
    const y = this.height * 0.84;
    const ring = this.add.circle(x, y, 46 * this.uiScale, 0xd8f1f7, 0.7).setDepth(6);
    this.tweens.add({ targets: ring, scale: 1.14, alpha: 0.3, duration: 700, yoyo: true, repeat: -1 });
    this.waterDrop = this.add.image(x, y, "drop").setScale(4.4 * this.uiScale).setDepth(7);
    this.waterDrop.setInteractive({ useHandCursor: true, draggable: true });
    this.input.setDraggable(this.waterDrop);
    this.waterDrop.on("dragstart", () => {
      this.tweens.killTweensOf(this.waterDrop);
      this.waterDrop.setScale(5 * this.uiScale);
    });
    this.waterDrop.on("drag", (pointer, dragX, dragY) => {
      this.waterDrop.x = dragX;
      this.waterDrop.y = dragY;
      ring.setPosition(dragX, dragY);
    });
    this.waterDrop.on("dragend", () => {
      if (this.isInsideFace(this.waterDrop.x, this.waterDrop.y)) {
        ring.destroy();
        this.doRinse();
      } else {
        this.tweens.add({ targets: [this.waterDrop, ring], x, y, duration: 260, ease: "Back.easeOut" });
      }
    });
  }

  doRinse() {
    this.phase = "rinsing";
    this.waterDrop.destroy();
    splash(this);
    this.setInstruction("Nước mát, bọt trôi nhẹ…");
    this.say("Chỉ cần xả sạch, không cần chà thêm.");

    const emitter = this.add.particles(this.faceX, this.faceY - this.face.displayHeight * 0.35, "drop", {
      x: { min: -this.face.displayWidth * 0.32, max: this.face.displayWidth * 0.32 },
      speedY: { min: 180, max: 270 },
      speedX: { min: -20, max: 20 },
      lifespan: 800,
      scale: { start: 1.3, end: 0.5 },
      alpha: { start: 0.85, end: 0.1 },
      frequency: 42,
      quantity: 2
    }).setDepth(7);

    this.tweens.add({ targets: this.foamLayer, alpha: 0, duration: 1400, ease: "Sine.easeInOut" });
    this.time.delayedCall(1600, () => {
      emitter.stop();
      this.time.delayedCall(500, () => emitter.destroy());
      this.completeCare();
    });
  }

  completeCare() {
    this.phase = "done";
    this.foamLayer?.destroy();
    this.happyFace = this.add.image(this.faceX, this.faceY, "face-happy")
      .setScale(this.faceScale * 1.02)
      .setAlpha(0)
      .setDepth(2);
    this.tweens.add({ targets: this.happyFace, alpha: 1, duration: 500 });
    this.tweens.add({ targets: this.face, alpha: 0, duration: 400 });
    addSparkles(this, this.faceX, this.faceY, 24);
    chime(this);
    this.say("Da mình sạch mà không căng rát. Mình nhớ rồi!", "Linh");
    this.setInstruction("Ca phục vụ đầu tiên đã hoàn thành");

    this.catIdle?.stop();
    this.catSway?.stop();
    this.cat.setAngle(0);
    this.tweens.add({
      targets: this.cat,
      y: this.cat.y - 28,
      duration: 210,
      yoyo: true,
      repeat: 1,
      ease: "Sine.easeOut",
      onComplete: () => this.startCatIdle(this.height * 0.7)
    });
    this.tweens.add({
      targets: this, reward: 12, duration: 850,
      onUpdate: () => this.rewardText.setText(`✦ ${Math.round(this.reward)}`)
    });

    const rewardStar = this.add.text(this.faceX, this.faceY, "✦", { fontSize: "54px", color: "#d5a53f" }).setOrigin(0.5).setDepth(12);
    this.tweens.add({
      targets: rewardStar,
      x: this.width / 2,
      y: 40,
      scale: 0.35,
      alpha: 0,
      duration: 850,
      ease: "Cubic.easeIn",
      onComplete: () => rewardStar.destroy()
    });

    this.unlockPlant();
    this.time.delayedCall(1900, () => this.say("Nhẹ nhàng là đủ. Hẹn Linh lần sau nhé!", this.catName));
    this.time.delayedCall(2800, () => this.showEndPanel());
  }

  unlockPlant() {
    const x = this.width * 0.08;
    const y = this.height * 0.77;
    this.plant = this.add.container(x, y).setDepth(5).setScale(0);
    const pot = this.add.graphics();
    pot.fillStyle(0xb97868, 1);
    pot.fillRoundedRect(-32, 0, 64, 55, 12);
    pot.fillStyle(0x7f9b83, 1);
    pot.fillEllipse(-18, -9, 37, 60);
    pot.fillEllipse(15, -18, 38, 66);
    pot.fillEllipse(28, 1, 30, 48);
    this.plant.add(pot);
    this.tweens.add({ targets: this.plant, scale: 1, duration: 520, ease: "Back.easeOut" });
    addSparkles(this, x, y - 20, 12);
  }

  showEndPanel() {
    const overlay = this.add.rectangle(0, 0, this.width, this.height, 0x34332e, 0.28).setOrigin(0).setDepth(40).setInteractive();
    const panelWidth = Math.min(480, this.width * 0.86);
    const panelHeight = 370;
    const panel = this.add.container(this.width / 2, this.height / 2).setDepth(41);
    const bg = this.add.graphics();
    bg.fillStyle(0x3b3328, 0.16);
    bg.fillRoundedRect(-panelWidth / 2 + 5, -panelHeight / 2 + 10, panelWidth, panelHeight, 30);
    bg.fillStyle(0xfffaf2, 1);
    bg.fillRoundedRect(-panelWidth / 2, -panelHeight / 2, panelWidth, panelHeight, 30);
    panel.add(bg);

    const title = this.add.text(0, -132, "Ca đầu hoàn thành!", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "34px",
      fontStyle: "900",
      color: "#455f4b"
    }).setOrigin(0.5);
    const subtitle = this.add.text(0, -83, "Làm sạch dịu nhẹ", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "21px",
      color: "#746f64"
    }).setOrigin(0.5);
    const reward = this.add.text(0, -35, "✦ 12   ·   Chậu sen đá mới", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "23px",
      fontStyle: "900",
      color: "#9a712e"
    }).setOrigin(0.5);
    panel.add([title, subtitle, reward]);

    const replay = makeButton(this, 0, 48, "Chơi lại", () => {
      this.scene.start("Shop", { catId: this.catId, catName: this.catName });
    }, { width: 250, height: 60, fontSize: "23px" });
    const change = makeButton(this, 0, 124, "Đổi mèo", () => {
      this.scene.start("Select");
    }, { width: 250, height: 54, fontSize: "20px", color: 0x9c8a72 });
    panel.add([replay, change]);
    panel.setScale(0.85);
    panel.setAlpha(0);
    this.tweens.add({ targets: panel, scale: 1, alpha: 1, duration: 280, ease: "Back.easeOut" });
    overlay.on("pointerdown", () => {});
  }

  showHint() {
    let text = "Mình ở đây nếu bạn cần.";
    let target = null;
    if (this.phase === "prep") {
      text = "Chạm vào chai ba lần để tạo bọt nhé.";
      target = this.bottle;
    } else if (this.phase === "foam-ready") {
      text = "Giữ cụm bọt rồi kéo vào giữa gương mặt.";
      target = this.puff;
    } else if (this.phase === "apply") {
      text = "Giữ ngón tay trên mặt và xoa qua từng vòng tròn.";
      target = this.face;
    } else if (this.phase === "rinse") {
      text = "Kéo giọt nước xanh lên gương mặt.";
      target = this.waterDrop;
    } else if (this.phase === "done") {
      text = "Ca phục vụ đã xong. Bạn có thể chơi lại để thử nhịp khác.";
    }
    this.say(text);
    if (target) {
      const hand = this.add.text(target.x, target.y - 80, "👆", { fontSize: "42px" }).setOrigin(0.5).setDepth(35);
      this.tweens.add({ targets: hand, y: hand.y + 15, duration: 400, yoyo: true, repeat: 3 });
      this.time.delayedCall(1800, () => hand.destroy());
    }
  }

  floatText(text, x, y, color) {
    const label = this.add.text(x, y, text, {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "19px",
      fontStyle: "900",
      color
    }).setOrigin(0.5).setDepth(15);
    this.tweens.add({ targets: label, y: y - 38, alpha: 0, duration: 700, ease: "Sine.easeOut", onComplete: () => label.destroy() });
  }
}
