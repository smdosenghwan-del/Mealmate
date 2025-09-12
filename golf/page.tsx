'use client';

import { useRef, useEffect, useState } from 'react';

const WIDTH = 500;
const HEIGHT = 300;
const HOLE = { x: 450, y: 150, r: 10 };
const BALL_RADIUS = 5;
const FRICTION = 0.98;

export default function GolfPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ballRef = useRef({ x: 50, y: 150, vx: 0, vy: 0 });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame: number;
    function draw() {
      const ball = ballRef.current;
      ctx.clearRect(0, 0, WIDTH, HEIGHT);

      // update position
      ball.x += ball.vx;
      ball.y += ball.vy;
      ball.vx *= FRICTION;
      ball.vy *= FRICTION;

      // check hole
      if (!message && Math.hypot(ball.x - HOLE.x, ball.y - HOLE.y) < HOLE.r) {
        setMessage('Hole in one!');
        ball.vx = 0;
        ball.vy = 0;
      }

      // draw hole
      ctx.fillStyle = 'black';
      ctx.beginPath();
      ctx.arc(HOLE.x, HOLE.y, HOLE.r, 0, Math.PI * 2);
      ctx.fill();

      // draw ball
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, BALL_RADIUS, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      animationFrame = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(animationFrame);
  }, [message]);

  function handleClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ball = ballRef.current;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dx = x - ball.x;
    const dy = y - ball.y;
    ball.vx = dx * 0.05;
    ball.vy = dy * 0.05;
    setMessage('');
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        onClick={handleClick}
        className="border"
      />
      <p>Click on the canvas to hit the ball toward the hole.</p>
      {message && <p className="font-bold text-green-600">{message}</p>}
    </div>
  );
}

