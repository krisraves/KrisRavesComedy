'use client';

import { useEffect, useRef, useState } from 'react';
import { GameKey } from '@/lib/types';
import { gameLabels } from '@/lib/game-map';

type Props = { open: boolean; game: GameKey; onClose: () => void };
type InputState = { left: boolean; right: boolean; dive: boolean };

const bestKey = (g: GameKey) => `kris-raves-best-${g}`;

export function GameOverlay({ open, game, onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const input = useRef<InputState>({ left: false, right: false, dive: false });
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [runId, setRunId] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!open) return;
    setScore(0);
    setBest(Number(localStorage.getItem(bestKey(game)) || 0));
  }, [open, game, runId]);

  useEffect(() => {
    if (!open) return;
    const down = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') input.current.left = true;
      if (e.key === 'ArrowRight') input.current.right = true;
      if (e.key === ' ') input.current.dive = true;
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') input.current.left = false;
      if (e.key === 'ArrowRight') input.current.right = false;
      if (e.key === ' ') input.current.dive = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let raf = 0;
    let live = true;
    let points = 0;
    const saveScore = (next: number) => {
      points = next;
      setScore(next);
      setBest((prev) => {
        if (next > prev) {
          localStorage.setItem(bestKey(game), String(next));
          return next;
        }
        return prev;
      });
    };

    const drawFire = () => {
      let x = 200;
      let lives = 3;
      let person = { x: 45, y: 8, vx: 1.4, vy: 0.7 };
      const loop = () => {
        if (!live) return;
        if (input.current.left) x -= 4;
        if (input.current.right) x += 4;
        x = Math.max(30, Math.min(370, x));
        person.x += person.vx;
        person.y += person.vy;
        person.vy += 0.05;
        const bounce = Math.abs(person.x - x) < 45 && person.y > 230 && person.y < 260;
        if (bounce) {
          person.vy = -3.6;
          person.vx = 2.2;
        }
        if (person.x > 380 && person.y < 120) {
          saveScore(points + 10);
          person = { x: 45, y: 8, vx: 1.2 + Math.random(), vy: 0.7 };
        }
        if (person.y > 300) {
          lives -= 1;
          person = { x: 45, y: 8, vx: 1.2 + Math.random(), vy: 0.7 };
          if (lives <= 0) live = false;
        }
        ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, 420, 300);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(12, 0, 35, 160);
        ctx.fillStyle = '#22d3ee'; ctx.fillRect(374, 58, 38, 45);
        ctx.fillStyle = '#a855f7'; ctx.fillRect(x - 35, 250, 70, 12);
        ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(person.x, person.y, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.fillText(`Lives:${lives} Score:${points}`, 8, 292);
        raf = requestAnimationFrame(loop);
      };
      loop();
    };

    const drawFallDown = () => {
      let px = 210;
      let py = 80;
      let vy = 1;
      let frame = 0;
      const platforms = Array.from({ length: 8 }, (_, i) => ({ y: i * 44, holeX: 70 + Math.random() * 250 }));
      const loop = () => {
        if (!live) return;
        frame += 1;
        const speed = 1.2 + frame / 1500;
        if (input.current.left) px -= 3;
        if (input.current.right) px += 3;
        px = Math.max(8, Math.min(412, px));
        vy += 0.25;
        py += vy;
        platforms.forEach((p) => (p.y -= speed));
        if (platforms[0].y < -10) {
          platforms.shift();
          platforms.push({ y: 340, holeX: 60 + Math.random() * 260 });
          saveScore(points + 1);
        }
        for (const p of platforms) {
          const contact = py > p.y - 8 && py < p.y + 8;
          const inHole = px > p.holeX && px < p.holeX + 70;
          if (contact && !inHole && vy > 0) { py = p.y - 9; vy = -0.8; }
        }
        if (py < 0 || py > 320) live = false;

        ctx.fillStyle = '#030712'; ctx.fillRect(0, 0, 420, 300);
        ctx.fillStyle = '#334155';
        for (const p of platforms) {
          ctx.fillRect(0, p.y, p.holeX, 8);
          ctx.fillRect(p.holeX + 70, p.y, 420, 8);
        }
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(px - 6, py - 6, 12, 12);
        ctx.fillText(`Score:${points}`, 10, 292);
        raf = requestAnimationFrame(loop);
      };
      loop();
    };

    const drawFlappy = () => {
      let px = 90;
      let py = 140;
      let vy = -0.2;
      let frame = 0;
      const pipes = Array.from({ length: 4 }, (_, i) => ({ x: 230 + i * 120, gap: 60 + Math.random() * 140, passed: false }));
      const loop = () => {
        if (!live) return;
        frame += 1;
        if (input.current.left) px -= 2.8;
        if (input.current.right) px += 2.8;
        if (input.current.dive) vy += 0.6;
        vy -= 0.06;
        py += vy;
        px = Math.max(10, Math.min(180, px));

        pipes.forEach((p) => (p.x -= 2 + frame / 1800));
        if (pipes[0].x < -40) {
          pipes.shift();
          pipes.push({ x: 460, gap: 60 + Math.random() * 140, passed: false });
        }
        for (const p of pipes) {
          const hitX = px > p.x - 12 && px < p.x + 26;
          const inGap = py > p.gap && py < p.gap + 80;
          if (hitX && !inGap) live = false;
          if (!p.passed && p.x + 26 < px) { p.passed = true; saveScore(points + 1); }
        }
        if (py < 0 || py > 300) live = false;

        ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, 420, 300);
        ctx.fillStyle = '#22c55e';
        pipes.forEach((p) => {
          ctx.fillRect(p.x, 0, 24, p.gap);
          ctx.fillRect(p.x, p.gap + 80, 24, 300);
        });
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill();
        if (!reduceMotion && frame % 8 < 4) { ctx.fillStyle = '#fff'; ctx.fillRect(px - 18, py, 8, 2); }
        ctx.fillStyle = '#e2e8f0'; ctx.fillText(`Score:${points}`, 10, 292);
        raf = requestAnimationFrame(loop);
      };
      loop();
    };

    if (game === 'fire') drawFire();
    if (game === 'falldown') drawFallDown();
    if (game === 'flappy') drawFlappy();

    return () => { cancelAnimationFrame(raf); live = false; input.current = { left: false, right: false, dive: false }; };
  }, [open, game, runId, reduceMotion]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/95 p-4">
      <div className="w-full max-w-2xl rounded-xl border border-slate-700 bg-slate-900 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold">{gameLabels[game]}</h2>
          <button onClick={onClose} className="rounded border border-slate-500 px-2 py-1 text-sm">Back to Site</button>
        </div>
        <p className="mb-3 text-sm text-slate-300">Arrow keys or mouse buttons move. Space (or mouse press) triggers dive in flappy mode. Tap left/right on mobile. Esc closes.</p>
        <canvas
          ref={canvasRef}
          width={420}
          height={300}
          className="mx-auto w-full max-w-[640px] rounded border border-slate-700 bg-black"
          onMouseDown={(e) => {
            if (e.button === 0) input.current.left = true;
            if (e.button === 2) input.current.right = true;
            input.current.dive = true;
          }}
          onMouseUp={() => (input.current = { left: false, right: false, dive: false })}
          onContextMenu={(e) => e.preventDefault()}
          onTouchStart={(e) => {
            const touch = e.touches[0];
            const rect = (e.target as HTMLCanvasElement).getBoundingClientRect();
            input.current.left = touch.clientX - rect.left < rect.width / 2;
            input.current.right = !input.current.left;
            input.current.dive = true;
          }}
          onTouchEnd={() => (input.current = { left: false, right: false, dive: false })}
        />
        <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
          <span>Score: {score} · Best: {best}</span>
          <button onClick={() => setRunId((n) => n + 1)} className="rounded bg-brand-500 px-3 py-1 font-semibold hover:bg-brand-700">Restart</button>
        </div>
      </div>
    </div>
  );
}
