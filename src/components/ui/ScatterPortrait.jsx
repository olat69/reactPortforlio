import { useEffect, useRef } from "react";

// Work in grid coordinates so the same motion fits the mobile and desktop crops.
function samplePortrait(image, canvas) {
  const width = image.clientWidth;
  // Use an even grid so the origin always lies on a whole canvas pixel.
  const count = 2 * Math.round(width / 6);
  const cell = Math.ceil(width * Math.min(devicePixelRatio, 2) / count);
  const sample = document.createElement("canvas");
  sample.width = sample.height = count;
  const sampler = sample.getContext("2d");
  const ctx = canvas.getContext("2d");
  if (!ctx || !sampler) return null;

  sampler.drawImage(image, 0, 0, count, count);
  const pixels = sampler.getImageData(0, 0, count, count).data;
  const particles = [];
  const half = count / 2;
  for (let y = 0; y < count; y++) {
    for (let x = 0; x < count; x++) {
      if ((x + 0.5 - half) ** 2 + (y + 0.5 - half) ** 2 > (half + 0.5) ** 2) continue;
      const i = (y * count + x) * 4;
      const angle = Math.random() * Math.PI * 2;
      particles.push({
        x, y, dx: 0, dy: 0, travel: 0,
        color: `rgb(${pixels[i]},${pixels[i + 1]},${pixels[i + 2]})`,
        driftX: Math.cos(angle), driftY: Math.sin(angle),
        speed: 0.2 + Math.random() * 0.8,
        size: 0.28 + Math.random() * 0.68,
      });
    }
  }

  // Allow particles to fly outside the circular frame. Integer cell boundaries
  // keep the untouched part of the photograph sharp and free of grid seams.
  canvas.width = canvas.height = 2 * count * cell;
  ctx.scale(cell, cell);
  ctx.translate(half, half);
  return { count, particles, ctx };
}

export default function ScatterPortrait() {
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const button = buttonRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let field, pointer, burst, frame, previousTime;

    function reset() {
      cancelAnimationFrame(frame);
      frame = previousTime = pointer = burst = field = null;
      canvas.hidden = true;
      image.style.opacity = "";
      canvas.width = canvas.height = 0;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function draw(now) {
      frame = null;
      const { ctx, count, particles } = field;
      if (burst && now - burst.time > 1200) burst = null;
      const center = burst ?? pointer;
      const dt = Math.min(50, now - (previousTime ?? now - 16));
      previousTime = now;
      const ease = 1 - Math.exp(-dt / 62);
      let moving = false;

      ctx.clearRect(-count / 2, -count / 2, 2 * count, 2 * count);
      ctx.save();
      ctx.beginPath();
      ctx.arc(count / 2, count / 2, count / 2, 0, 2 * Math.PI);
      ctx.clip();
      ctx.drawImage(image, 0, 0, count, count);
      ctx.restore();

      // Clear the moving cells first, then draw their fragments over the photo.
      for (const p of particles) {
        let tx = 0, ty = 0;
        if (center) {
          const x = p.x + 0.5 - center.x;
          const y = p.y + 0.5 - center.y;
          const distance = Math.sqrt(x * x + y * y);
          let force;
          if (burst) {
            // Travel out from the point of contact, then pull each piece home.
            const age = now - burst.time - 270 * distance / count - p.speed * 85;
            const phase = Math.max(0, Math.min(1, age / 820));
            force = Math.sin(Math.PI * phase) * count * 0.37;
          } else {
            const falloff = Math.max(0, 1 - distance / (count * 0.18));
            force = falloff * falloff * count * 0.35;
          }
          const radial = 0.72 / Math.max(distance, 0.5);
          tx = force * p.speed * (x * radial + p.driftX * 0.65);
          ty = force * p.speed * (y * radial + p.driftY * 0.65 - 0.13);
        }
        p.dx += (tx - p.dx) * ease;
        p.dy += (ty - p.dy) * ease;
        if (Math.abs(tx - p.dx) + Math.abs(ty - p.dy) > 0.025) moving = true;
        // Keep the original pixels until a fragment has moved visibly.
        p.travel = Math.abs(p.dx) + Math.abs(p.dy);
        if (p.travel < 0.45) continue;
        ctx.clearRect(p.x, p.y, 1, 1);
      }
      for (const p of particles) {
        if (p.travel < 0.45) continue;
        const size = 1 + (p.size - 1) * Math.min(1, p.travel / 3);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x + p.dx + (1 - size) / 2, p.y + p.dy + (1 - size) / 2, size, size);
      }

      canvas.hidden = false;
      image.style.opacity = "0";
      if (moving || burst) schedule();
      else if (!pointer) reset();
    }

    function interact(event) {
      const click = event.type === "click";
      if (reduced.matches || !image.naturalWidth || !image.clientWidth) return;
      if (!click && event.pointerType !== "mouse") return;
      field ??= samplePortrait(image, canvas);
      if (!field) return;
      const rect = button.getBoundingClientRect();
      const point = click && event.detail === 0
        ? { x: field.count / 2, y: field.count / 2 }
        : {
            x: (event.clientX - rect.left) * field.count / rect.width,
            y: (event.clientY - rect.top) * field.count / rect.height,
          };
      if (click) {
        pointer = null;
        burst = { ...point, time: performance.now() };
      } else {
        pointer = point;
      }
      schedule();
    }

    function leave() {
      pointer = null;
      if (field) schedule();
    }

    button.hidden = false;
    button.addEventListener("pointermove", interact);
    button.addEventListener("pointerleave", leave);
    button.addEventListener("click", interact);
    window.addEventListener("blur", reset);
    window.addEventListener("resize", reset);
    reduced.addEventListener("change", reset);
    return () => {
      reset();
      button.removeEventListener("pointermove", interact);
      button.removeEventListener("pointerleave", leave);
      button.removeEventListener("click", interact);
      window.removeEventListener("blur", reset);
      window.removeEventListener("resize", reset);
      reduced.removeEventListener("change", reset);
    };
  }, []);

  return (
    <>
      <img ref={imageRef} src="/hero.jpeg" alt="Temitope Olaniyan" width={1080} height={1080} loading="eager" />
      <canvas ref={canvasRef} className="portrait-particles" hidden aria-hidden="true" />
      <button ref={buttonRef} hidden type="button" className="portrait-scatter" aria-label="Scatter portrait particles" />
    </>
  );
}
