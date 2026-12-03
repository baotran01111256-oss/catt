import Phaser from "phaser";
import "./style.css";
import { BootScene } from "./scenes/BootScene.js";
import { SelectScene } from "./scenes/SelectScene.js";
import { ShopScene } from "./scenes/ShopScene.js";

const portrait = window.innerHeight > window.innerWidth;
const width = portrait ? 720 : 1100;
const height = portrait ? 1080 : 720;

const config = {
  type: Phaser.AUTO,
  parent: "game",
  width,
  height,
  backgroundColor: "#f4e8d5",
  dom: { createContainer: true },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width,
    height
  },
  render: {
    antialias: true,
    roundPixels: false
  },
  scene: [BootScene, SelectScene, ShopScene]
};

new Phaser.Game(config);

window.addEventListener("orientationchange", () => {
  window.setTimeout(() => window.location.reload(), 250);
});
