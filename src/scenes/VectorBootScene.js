import Phaser from "phaser";
import { VECTOR_ASSETS } from "../vectorAssets.js";

export class VectorBootScene extends Phaser.Scene {
  constructor() {
    super("VectorBoot");
  }

  preload() {
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor("#f4e8d5");
    this.add.text(width / 2, height / 2 - 30, "Tiệm Mèo Mềm", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "44px",
      fontStyle: "900",
      color: "#526e58"
    }).setOrigin(0.5);
    const loading = this.add.text(width / 2, height / 2 + 34, "Đang chuẩn bị bàn trang điểm…", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "20px",
      color: "#80715f"
    }).setOrigin(0.5);

    Object.entries(VECTOR_ASSETS).forEach(([key, asset]) => {
      this.load.svg(key, asset.url, { width: asset.width * 2, height: asset.height * 2 });
    });
    this.load.on("complete", () => loading.setText("Xong rồi!"));
  }

  create() {
    const dot = this.make.graphics({ x: 0, y: 0, add: false });
    dot.fillStyle(0xffffff, 1);
    dot.fillCircle(6, 6, 6);
    dot.generateTexture("spark", 12, 12);
    dot.destroy();

    const drop = this.make.graphics({ x: 0, y: 0, add: false });
    drop.fillStyle(0x8fd3e8, 0.95);
    drop.fillCircle(5, 7, 5);
    drop.fillTriangle(5, 0, 1, 7, 9, 7);
    drop.generateTexture("drop", 10, 12);
    drop.destroy();

    this.scene.start("Salon");
  }
}
