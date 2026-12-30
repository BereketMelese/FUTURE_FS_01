import { useEffect, useRef } from 'react';

const random = (min, max) => min + Math.random() * (max - min);

export default function Smoke() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 128;
    const spriteContext = sprite.getContext('2d');
    const gradient = spriteContext.createRadialGradient(64, 64, 5, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(98, 93, 87, .28)');
    gradient.addColorStop(.4, 'rgba(115, 108, 101, .18)');
    gradient.addColorStop(1, 'rgba(126, 118, 108, 0)');
    spriteContext.fillStyle = gradient;
    spriteContext.fillRect(0, 0, 128, 128);

    let width = 0;
    let height = 0;
    let frameId;
    let previousTime = 0;
    let emission = 0;
    const particles = [];
    const makeParticle = (age = 0) => ({
      age,
      life: random(3800, 6500),
      origin: random(-.085, .085),
      phase: random(0, Math.PI * 2),
      sway: random(.7, 1.3),
      wind: random(-.09, .09),
      size: random(.75, 1.35),
    });
    for (let index = 0; index < 65; index += 1) {
      const particle = makeParticle(random(0, 6100));
      if (particle.age < particle.life) particles.push(particle);
    }

    function sizeCanvas() {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function render(delta, time) {
      context.clearRect(0, 0, width, height);
      emission += delta;
      while (emission > 85) {
        particles.push(makeParticle());
        emission -= 85;
      }
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.age += delta;
        const progress = particle.age / particle.life;
        if (progress >= 1) {
          particles.splice(index, 1);
          continue;
        }
        const wave = Math.sin(particle.age / 560 * particle.sway + particle.phase);
        const x = width * (.5 + particle.origin + wave * (.012 + progress * .045) + particle.wind * progress * progress);
        const y = height * (.81 - progress * .56);
        const radius = width * (.027 + progress * .073) * particle.size;
        const opacity = Math.pow(Math.sin(Math.PI * progress), .8) * .22;
        context.globalAlpha = opacity;
        context.drawImage(sprite, x - radius, y - radius * 1.3, radius * 2, radius * 2.6);
        context.globalAlpha = opacity * .38;
        context.drawImage(sprite, x - radius * .7 + Math.sin(time / 900 + particle.phase) * 4, y - radius * 1.1, radius * 1.4, radius * 2.1);
      }
      context.globalAlpha = 1;
    }

    function tick(time) {
      const delta = previousTime ? Math.min(time - previousTime, 50) : 16;
      previousTime = time;
      if (document.documentElement.dataset.theme !== 'dark' && !motionPreference.matches) render(delta, time);
      frameId = window.requestAnimationFrame(tick);
    }

    sizeCanvas();
    render(0, 0);
    frameId = window.requestAnimationFrame(tick);
    const resizeObserver = new ResizeObserver(sizeCanvas);
    resizeObserver.observe(canvas);
    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
    };
  }, []);

  return <canvas className="smoke-canvas" ref={canvasRef} aria-hidden="true" />;
}
