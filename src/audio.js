export function tone(scene, frequency = 440, duration = 0.08, type = "sine", volume = 0.035) {
  if (scene.registry.get("muted")) return;
  const context = scene.sound?.context;
  if (!context) return;
  if (context.state === "suspended") context.resume();

  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + duration);
}

export function pop(scene, step = 0) {
  tone(scene, 330 + step * 70, 0.09, "sine", 0.04);
}

export function chime(scene) {
  [523, 659, 784].forEach((frequency, index) => {
    scene.time.delayedCall(index * 105, () => tone(scene, frequency, 0.24, "sine", 0.045));
  });
}

export function splash(scene) {
  tone(scene, 190, 0.22, "triangle", 0.035);
  scene.time.delayedCall(70, () => tone(scene, 260, 0.18, "sine", 0.025));
}
