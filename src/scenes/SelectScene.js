import Phaser from "phaser";
import { drawShopBackground, makeButton } from "../art.js";
import { pop } from "../audio.js";

const CATS = [
  { id: "bo", name: "Bơ", texture: "cat-bo", note: "Mềm mại" },
  { id: "miso", name: "Miso", texture: "cat-miso", note: "Hơi cool" },
  { id: "mun", name: "Mun", texture: "cat-mun", note: "Gọn gàng" }
];

export class SelectScene extends Phaser.Scene {
  constructor() {
    super("Select");
  }

  create() {
    const width = this.scale.width;
    const height = this.scale.height;
    this.selectedCat = "bo";
    this.catName = "Bơ";
    this.nameTouched = false;

    try {
      const saved = JSON.parse(localStorage.getItem("soft-paw-game") || "null");
      if (saved && CATS.some((cat) => cat.id === saved.catId)) {
        this.selectedCat = saved.catId;
        this.catName = String(saved.catName || "Bơ").slice(0, 14);
      } else {
        this.catName = CATS.find((cat) => cat.id === this.selectedCat).name;
      }
    } catch {
      // Dùng Bơ nếu bộ nhớ cục bộ không khả dụng.
    }

    drawShopBackground(this);

    this.add.text(width / 2, height * 0.11, "Tiệm Mèo Mềm", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: `${Math.round(Math.min(54, width * 0.072))}px`,
      fontStyle: "900",
      color: "#425b48"
    }).setOrigin(0.5);

    this.add.text(width / 2, height * 0.18, "Chọn người bạn sẽ cùng bạn mở tiệm", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: `${Math.round(Math.min(24, width * 0.034))}px`,
      color: "#746f64"
    }).setOrigin(0.5);

    this.selectionGraphics = this.add.graphics();
    this.catSprites = [];
    const positions = [0.17, 0.5, 0.83];
    const catScale = Math.min(0.34, width / 2100, height / 2200);

    CATS.forEach((cat, index) => {
      const x = width * positions[index];
      const y = height * 0.5;
      const sprite = this.add.image(x, y, cat.texture).setScale(catScale);
      sprite.setInteractive({ useHandCursor: true });
      sprite.on("pointerdown", () => this.selectCat(cat.id));
      sprite.on("pointerover", () => this.tweens.add({ targets: sprite, scale: catScale * 1.05, duration: 120 }));
      sprite.on("pointerout", () => this.tweens.add({ targets: sprite, scale: catScale, duration: 120 }));
      this.tweens.add({
        targets: sprite,
        y: y - 8,
        duration: 1500 + index * 170,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.add.text(x, y + height * 0.2, `${cat.name} · ${cat.note}`, {
        fontFamily: "Nunito, Segoe UI, sans-serif",
        fontSize: "21px",
        fontStyle: "800",
        color: "#514b42"
      }).setOrigin(0.5);
      this.catSprites.push({ cat, sprite, x, y, scale: catScale });
    });

    this.nameForm = this.add.dom(width / 2, height * 0.77).createFromHTML(`
      <div class="name-plate">
        <span>Tên của bạn ấy</span>
        <input id="cat-name" type="text" maxlength="14" autocomplete="off" aria-label="Tên mèo">
      </div>`);
    const input = this.nameForm.getChildByID("cat-name");
    input.value = this.catName;
    input.addEventListener("input", () => {
      this.catName = input.value.slice(0, 14);
      this.nameTouched = true;
    });

    makeButton(this, width / 2, height * 0.89, "Mở tiệm", () => {
      const chosenName = input.value.trim() || CATS.find((cat) => cat.id === this.selectedCat).name;
      try {
        localStorage.setItem("soft-paw-game", JSON.stringify({ catId: this.selectedCat, catName: chosenName }));
      } catch {
        // Không chặn game nếu bộ nhớ cục bộ bị tắt.
      }
      this.scene.start("Shop", { catId: this.selectedCat, catName: chosenName });
    }, { width: 250, height: 68, fontSize: "27px" });

    this.drawSelection();
  }

  selectCat(id) {
    this.selectedCat = id;
    const cat = CATS.find((item) => item.id === id);
    if (!this.nameTouched) {
      this.catName = cat.name;
      const input = this.nameForm.getChildByID("cat-name");
      input.value = cat.name;
    }
    pop(this, 1);
    this.drawSelection();
  }

  drawSelection() {
    const g = this.selectionGraphics;
    g.clear();
    this.catSprites.forEach(({ cat, x, y, scale }) => {
      if (cat.id !== this.selectedCat) return;
      g.fillStyle(0x7f9b83, 0.2);
      g.fillEllipse(x, y + 122, 150, 32);
      g.lineStyle(4, 0x526e58, 0.85);
      g.strokeEllipse(x, y + 122, 150, 32);
    });
  }
}
