'use client';

import { useState } from 'react';
import { Link } from '@/components/ui';
import LayeredAvatar from '@/components/ui/LayeredAvatar';
import { PixelCheck, PixelCopy, PixelGithub, PixelMail, PixelPin, PixelX } from '@/components/ui/PixelIcons';
import { useLanguage } from '@/lib/i18n';

interface AboutSidebarProps {
  name: string;
  avatar?: string;
  email?: string;
  github?: string;
  twitter?: string;
}

export default function AboutSidebar({ name, email, github, twitter }: AboutSidebarProps) {
  const { language } = useLanguage();
  const zh = language === 'zh';
  const [copied, setCopied] = useState(false);
  const [pixelAvatar, setPixelAvatar] = useState(false);

  const copyEmail = () => {
    if (!email) return;
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <aside className="about-profile">
      <button
        type="button"
        className={`about-avatar-frame ${pixelAvatar ? 'is-pixelated' : ''}`}
        onClick={() => setPixelAvatar((prev) => !prev)}
        title={zh ? '点击切换 1-bit 像素风格' : 'Click to toggle 1-bit pixel filter'}
        aria-label={zh ? '切换头像像素效果' : 'Toggle avatar pixel filter'}
      >
        <LayeredAvatar alt="Coooder" size={64} />
      </button>
      <div className="about-profile-head">
        <h3>{name}</h3>
        <span className="about-location">
          <PixelPin size={12} />
          {zh ? '北京 / 杭州 · BUPT' : 'Beijing / Hangzhou · BUPT'}
        </span>
      </div>

      <div className="about-socials">
        {email && (
          <Link href={`mailto:${email}`} aria-label="Email Coooder">
            <PixelMail size={16} />
          </Link>
        )}
        {github && (
          <Link href={github} aria-label="Coooder on GitHub">
            <PixelGithub size={16} />
          </Link>
        )}
        {twitter && (
          <Link href={twitter} aria-label="Coooder on X">
            <PixelX size={16} />
          </Link>
        )}
        {email && (
          <button
            type="button"
            onClick={copyEmail}
            className="about-copy-chip"
            aria-label={zh ? '复制邮箱' : 'Copy email'}
          >
            {copied ? <PixelCheck size={12} /> : <PixelCopy size={12} />}
            <span>{copied ? (zh ? '已复制' : 'Copied') : zh ? '邮箱' : 'Email'}</span>
          </button>
        )}
      </div>
    </aside>
  );
}
