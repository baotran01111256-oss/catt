const files = import.meta.glob("../assets/vector/*.svg", {
  eager: true,
  query: "?url",
  import: "default"
});

const dimensions = {
  "customer-torso": [160, 220],
  "customer-head-side": [180, 210],
  "customer-face-front": [240, 300],
  "customer-face-happy": [240, 300],
  "customer-face-blink": [240, 300],
  "customer-upper-arm": [60, 130],
  "customer-forearm": [50, 120],
  "customer-hand": [50, 60],
  "customer-thigh": [70, 140],
  "customer-shin": [60, 130],
  "customer-foot": [100, 45],
  "cat-body": [200, 240],
  "cat-head": [220, 200],
  "cat-head-happy": [220, 200],
  "cat-head-blink": [220, 200],
  "cat-upper-arm": [60, 130],
  "cat-forearm": [50, 110],
  "cat-paw": [70, 70],
  "cat-tail": [90, 250],
  chair: [260, 280],
  vanity: [380, 220],
  cleanser: [80, 150],
  puff: [110, 85]
};

export const VECTOR_ASSETS = Object.fromEntries(
  Object.entries(dimensions).map(([key, [width, height]]) => [
    key,
    {
      url: files[`../assets/vector/${key}.svg`],
      width,
      height
    }
  ])
);

// Một đơn vị rig tương ứng với 1 px của bản SVG đã dựng.
// Mọi mảnh trong cùng một nhân vật dùng chung tỉ lệ để khớp nhau.
export const CUSTOMER_PART = 0.55;
export const CAT_PART = 0.55;
