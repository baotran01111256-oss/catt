import Phaser from "phaser";
import "./style.css";
import { VectorBootScene } from "./scenes/VectorBootScene.js";
import { SalonScene } from "./scenes/SalonScene.js";

const config = {
  type: Phaser.AUTO,
  parent: "game",
  width: 1100,
  height: 720,
  backgroundColor: "#f4e8d5",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1100,
    height: 720
  },
  render: {
    antialias: true,
    roundPixels: false
  },
  scene: [VectorBootScene, SalonScene]
};

new Phaser.Game(config);
