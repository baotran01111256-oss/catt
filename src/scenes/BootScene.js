import Phaser from "phaser";
import catBo from "../../assets/game/cat-bo.webp";
import catMiso from "../../assets/game/cat-miso.webp";
import catMun from "../../assets/game/cat-mun.webp";
import customerBody from "../../assets/game/customer-body.webp";
import faceNeutral from "../../assets/game/face-neutral.webp";
import faceHappy from "../../assets/game/face-happy.webp";

export class BootScene extends Phaser.Scene {
  constructor() {
    super("Boot");
  }

  preload() {
    const width = this.scale.width;
    const height = this.scale.height;
    this.cameras.main.setBackgroundColor("#f4e8d5");

    this.add.text(width / 2, height / 2 - 56, "Tiệm Mèo Mềm", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "42px",
      fontStyle: "900",
      color: "#526e58"
    }).setOrigin(0.5);

    const label = this.add.text(width / 2, height / 2 + 5, "Đang mở tiệm…", {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: "20px",
      color: "#746f64"
    }).setOrigin(0.5);

    const track = this.add.graphics();
    track.fillStyle(0xe0d3bd, 1);
    track.fillRoundedRect(width / 2 - 130, height / 2 + 50, 260, 12, 6);
    const bar = this.add.graphics();
    this.load.on("progress", (value) => {
      bar.clear();
      bar.fillStyle(0x7f9b83, 1);
      bar.fillRoundedRect(width / 2 - 130, height / 2 + 50, 260 * value, 12, 6);
    });
    this.load.on("complete", () => label.setText("Mở cửa thôi!"));

    this.load.image("cat-bo", catBo);
    this.load.image("cat-miso", catMiso);
    this.load.image("cat-mun", catMun);
    this.load.image("customer-body", customerBody);
    this.load.image("face-neutral", faceNeutral);
    this.load.image("face-happy", faceHappy);
  }

  create() {
    const dot = this.make.graphics({ x: 0, y: 0, add: false });
    dot.fillStyle(0xffffff, 1);
    dot.fillCircle(6, 6, 6);
    dot.generateTexture("spark", 12, 12);
    dot.destroy();

    const drop = this.make.graphics({ x: 0, y: 0, add: false });
    drop.fillStyle(0x8fd3e8, 0.9);
    drop.fillCircle(5, 7, 5);
    drop.fillTriangle(5, 0, 1, 7, 9, 7);
    drop.generateTexture("drop", 10, 12);
    drop.destroy();

    this.scene.start("Select");
  }
}
