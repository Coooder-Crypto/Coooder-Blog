'use client';

import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';

interface LayeredAvatarProps {
  alt?: string;
  size?: number;
  className?: string;
  bgSrc?: string;
  fgSrc?: string;
}

export default function LayeredAvatar({
  alt = 'Coooder',
  size = 88,
  className = '',
  bgSrc = '/static/images/avatar/bg.jpg',
  fgSrc = '/static/images/avatar/bust.png',
}: LayeredAvatarProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0, active: false });

  const handlePointerMove = (e: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1..1
    setOffset({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0, active: false });
  };

  return (
    <span
      ref={ref}
      className={`layered-avatar ${offset.active ? 'is-active' : ''} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        ['--lx' as string]: offset.x.toFixed(3),
        ['--ly' as string]: offset.y.toFixed(3),
      }}
    >
      <img
        src={bgSrc}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className="layered-avatar-bg"
        draggable={false}
      />
      <img
        src={fgSrc}
        alt={alt}
        width={size}
        height={size}
        className="layered-avatar-fg"
        draggable={false}
      />
    </span>
  );
}
