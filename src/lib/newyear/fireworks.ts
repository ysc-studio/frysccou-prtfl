import { COLORS, LIGHT_COLORS } from "./palette";
import { isMoving, isOn } from "./state";

type Spark = { x: number; y: number; px: number; py: number; vx: number; vy: number; age: number; life: number; color: string };
type Shell = { x: number; y: number; vy: number; top: number; color: string };
type Bit = { x: number; y: number; v: number; phase: number; color: string; size: number };

export function createFireworks(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  let sparks: Spark[] = [];
  let shells: Shell[] = [];
  let bits: Bit[] = [];
  let width = 0;
  let height = 0;
  let wait = 900;
  let last = performance.now();
  let dirty = false;

  const palette = () => (document.documentElement.dataset.theme === "light" ? LIGHT_COLORS : COLORS);
  const pick = () => palette()[Math.floor(Math.random() * palette().length)];

  const resize = () => {
    const ratio = Math.min(1.5, window.devicePixelRatio || 1);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    bits = Array.from({ length: width < 700 ? 16 : 38 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      v: 0.3 + Math.random() * 0.7,
      phase: Math.random() * 6.3,
      color: pick(),
      size: 3 + Math.random() * 4,
    }));
  };

  const burst = (x: number, y: number, total: number, color = pick()) => {
    if (!isMoving()) return;
    for (let i = 0; i < total; i++) {
      const angle = (i / total) * Math.PI * 2 + Math.random() * 0.3;
      const speed = (total > 24 ? 4.4 : 2.2) * (0.45 + Math.random() * 0.7);
      sparks.push({ x, y, px: x, py: y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: 900 + Math.random() * 600, color: i % 7 === 0 ? "#fff3c4" : color });
    }
  };

  const launch = () => {
    const side = Math.random() < 0.5;
    const x = width * (side ? 0.04 + Math.random() * 0.26 : 0.7 + Math.random() * 0.26);
    shells.push({ x, y: height + 10, vy: -(9 + Math.random() * 3), top: height * (0.12 + Math.random() * 0.3), color: pick() });
  };

  const show = (count: number) => {
    for (let i = 0; i < count; i++) {
      setTimeout(() => burst(Math.random() * width, height * (0.1 + Math.random() * 0.45), 70), i * 220);
    }
  };

  const frame = (time: number) => {
    requestAnimationFrame(frame);
    const delta = Math.min(50, time - last);
    last = time;
    if (!isOn() || !isMoving() || document.hidden) {
      if (dirty) ctx.clearRect(0, 0, width, height);
      dirty = false;
      return;
    }
    dirty = true;
    const step = delta / 16.7;
    ctx.clearRect(0, 0, width, height);

    wait -= delta;
    if (wait <= 0) {
      launch();
      wait = 2600 + Math.random() * 2600;
    }

    ctx.globalAlpha = 0.75;
    bits.forEach((bit) => {
      bit.y += bit.v * step;
      bit.x += Math.sin(time / 900 + bit.phase) * 0.45 * step;
      if (bit.y > height + 8) {
        bit.y = -8;
        bit.x = Math.random() * width;
      }
      ctx.fillStyle = bit.color;
      ctx.save();
      ctx.translate(bit.x, bit.y);
      ctx.rotate(time / 700 + bit.phase);
      ctx.scale(1, Math.abs(Math.sin(time / 420 + bit.phase)) * 0.85 + 0.15);
      ctx.fillRect(-bit.size / 2, -bit.size / 4, bit.size, bit.size / 2);
      ctx.restore();
    });

    ctx.lineCap = "round";
    shells = shells.filter((shell) => {
      shell.y += shell.vy * step;
      shell.vy += 0.09 * step;
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = shell.color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(shell.x, shell.y);
      ctx.lineTo(shell.x, shell.y - shell.vy * 2.4);
      ctx.stroke();
      if (shell.y > shell.top && shell.vy < -1) return true;
      burst(shell.x, shell.y, width < 700 ? 34 : 62, shell.color);
      return false;
    });

    sparks = sparks.filter((spark) => spark.age < spark.life);
    ctx.lineWidth = 2;
    sparks.forEach((spark) => {
      spark.age += delta;
      spark.px = spark.x;
      spark.py = spark.y;
      spark.vx *= Math.pow(0.975, step);
      spark.vy = spark.vy * Math.pow(0.975, step) + 0.05 * step;
      spark.x += spark.vx * step;
      spark.y += spark.vy * step;
      ctx.globalAlpha = Math.max(0, 1 - spark.age / spark.life);
      ctx.strokeStyle = spark.color;
      ctx.beginPath();
      ctx.moveTo(spark.px - spark.vx * 2, spark.py - spark.vy * 2);
      ctx.lineTo(spark.x, spark.y);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  };

  resize();
  requestAnimationFrame(frame);
  return { burst, show, resize };
}

export type Fireworks = ReturnType<typeof createFireworks>;
