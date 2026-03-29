const root = document.documentElement;
const sigil = document.getElementById("sigil");
const wrap = document.getElementById("sigil-wrap");

const glow = document.getElementById("glow");
const speed = document.getElementById("speed");
const pulse = document.getElementById("pulse");
const chips = document.querySelectorAll(".chip");

const themes = {
  neon: { stroke: "#8f8aff", accent: "#69f6ff", bg2: "#141129" },
  ember: { stroke: "#ff8a5b", accent: "#ffd66e", bg2: "#28130e" },
  ice: { stroke: "#8ecaff", accent: "#dbf8ff", bg2: "#0b1e31" }
};

const updateGlow = () => {
  const glowValue = Number(glow.value);
  root.style.setProperty("--glow", `${8 + glowValue * 0.42}px`);
};

const updateSpeed = () => {
  const speedValue = Number(speed.value);
  const seconds = 28 - speedValue * 0.22;
  sigil.style.animationDuration = `${Math.max(4, seconds).toFixed(2)}s`;
};

const updatePulse = () => {
  const pulseValue = Number(pulse.value);
  const scale = 1 + pulseValue / 600;
  const opacity = 0.25 + pulseValue / 160;
  wrap.style.transform = `scale(${scale.toFixed(3)})`;
  wrap.style.opacity = opacity.toFixed(2);
};

const applyTheme = (mode) => {
  const palette = themes[mode];
  if (!palette) return;

  root.style.setProperty("--stroke", palette.stroke);
  root.style.setProperty("--accent", palette.accent);
  root.style.setProperty("--bg-2", palette.bg2);

  chips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.mode === mode);
  });
};

glow.addEventListener("input", updateGlow);
speed.addEventListener("input", updateSpeed);
pulse.addEventListener("input", updatePulse);

chips.forEach((chip) => {
  chip.addEventListener("click", () => applyTheme(chip.dataset.mode));
});

updateGlow();
updateSpeed();
updatePulse();
applyTheme("neon");
