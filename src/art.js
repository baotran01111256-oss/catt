export function drawShopBackground(scene, { floor = true } = {}) {
  const width = scene.scale.width;
  const height = scene.scale.height;
  const g = scene.add.graphics();

  g.fillStyle(0xf4e8d5, 1);
  g.fillRect(0, 0, width, height);

  g.fillStyle(0xfff8e9, 0.52);
  g.fillCircle(width * 0.15, height * 0.08, Math.max(width, height) * 0.28);

  const windowX = width * 0.07;
  const windowY = height * 0.16;
  const windowW = width * 0.25;
  const windowH = height * 0.29;
  g.fillStyle(0xfffbf1, 1);
  g.fillRoundedRect(windowX - 9, windowY - 9, windowW + 18, windowH + 18, 65);
  g.fillStyle(0xc8dde0, 1);
  g.fillRoundedRect(windowX, windowY, windowW, windowH, 55);
  g.fillStyle(0xf4d788, 0.9);
  g.fillCircle(windowX + windowW * 0.72, windowY + windowH * 0.24, Math.min(windowW, windowH) * 0.13);
  g.fillStyle(0xe8efda, 1);
  g.fillEllipse(windowX + windowW * 0.28, windowY + windowH * 0.92, windowW * 0.75, windowH * 0.38);
  g.fillStyle(0xfffbf1, 0.9);
  g.fillRect(windowX + windowW / 2 - 4, windowY, 8, windowH);

  const shelfY = height * 0.32;
  g.fillStyle(0xb78e68, 1);
  g.fillRoundedRect(width * 0.69, shelfY, width * 0.24, 12, 6);
  g.fillStyle(0x7f9b83, 1);
  g.fillRoundedRect(width * 0.73, shelfY - 45, 23, 45, 7);
  g.fillStyle(0xd98368, 1);
  g.fillRoundedRect(width * 0.79, shelfY - 36, 29, 36, 8);
  g.fillStyle(0xe4b85f, 1);
  g.fillRoundedRect(width * 0.86, shelfY - 52, 20, 52, 7);

  if (floor) {
    g.fillStyle(0xd8bd98, 1);
    g.fillRect(0, height * 0.76, width, height * 0.24);
    g.fillStyle(0xc5a580, 0.65);
    for (let x = 0; x < width; x += 90) {
      g.fillRect(x, height * 0.76, 3, height * 0.24);
    }
    g.fillStyle(0xead9bd, 1);
    g.fillEllipse(width * 0.56, height * 0.87, width * 0.48, height * 0.11);
  }

  g.fillStyle(0x7f9b83, 1);
  g.fillEllipse(width * 0.95, height * 0.7, 80, 28);
  g.fillEllipse(width * 0.91, height * 0.66, 60, 24);
  g.fillStyle(0xb97868, 1);
  g.fillRoundedRect(width * 0.91, height * 0.7, 70, 70, 16);

  return g;
}

export function makeButton(scene, x, y, label, onClick, options = {}) {
  const width = options.width || 230;
  const height = options.height || 64;
  const background = scene.add.graphics();
  background.fillStyle(options.color || 0x526e58, 1);
  background.fillRoundedRect(-width / 2, -height / 2, width, height, height / 2);
  background.lineStyle(2, 0xffffff, 0.35);
  background.strokeRoundedRect(-width / 2, -height / 2, width, height, height / 2);

  const text = scene.add.text(0, 0, label, {
    fontFamily: "Nunito, Segoe UI, sans-serif",
    fontSize: options.fontSize || "25px",
    fontStyle: "800",
    color: options.textColor || "#fffaf2"
  }).setOrigin(0.5);

  const button = scene.add.container(x, y, [background, text]);
  button.setSize(width, height);
  button.setInteractive({ useHandCursor: true });
  button.on("pointerover", () => scene.tweens.add({ targets: button, scale: 1.04, duration: 110 }));
  button.on("pointerout", () => scene.tweens.add({ targets: button, scale: 1, duration: 110 }));
  button.on("pointerdown", () => {
    scene.tweens.add({ targets: button, scale: 0.95, duration: 65, yoyo: true });
    onClick();
  });
  return button;
}

export function addSparkles(scene, x, y, count = 14) {
  const emitter = scene.add.particles(x, y, "spark", {
    speed: { min: 45, max: 190 },
    angle: { min: 0, max: 360 },
    lifespan: { min: 420, max: 850 },
    scale: { start: 1.1, end: 0 },
    alpha: { start: 1, end: 0 },
    quantity: count,
    emitting: false
  });
  emitter.explode(count);
  scene.time.delayedCall(1000, () => emitter.destroy());
  return emitter;
}
