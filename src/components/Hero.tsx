/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Profile } from '../types';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  profile: Profile;
  onScrollToWorks: () => void;
}

export default function Hero({ profile, onScrollToWorks }: HeroProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 md:py-24" id="home-hero-section">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
        {/* Left Side: Grayscale Avatar Frame */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="col-span-1 md:col-span-4 lg:col-span-3 flex justify-center md:justify-start"
          id="hero-avatar-wrapper"
        >
          <div className="relative aspect-square w-full max-w-[260px] md:max-w-none rounded-sm border border-neutral-800 bg-neutral-900 group overflow-hidden">
            <picture>
              {profile.avatarUrl?.startsWith('/assets/') && (
                <source
                  srcSet={profile.avatarUrl.replace(/\.(jpe?g|png)$/i, '.webp')}
                  type="image/webp"
                />
              )}
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover sketch-effect group-hover:scale-105 transition-transform duration-700"
                decoding="async"
                loading="eager"
              />
            </picture>
            {/* Artistic fine-mesh scanline noise overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:16px_16px] mix-blend-overlay opacity-30 pointer-events-none" />
          </div>
        </motion.div>

        {/* Right Side: Bold Swiss Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="col-span-1 md:col-span-8 lg:col-span-9 space-y-6 text-left"
          id="hero-intro-copy"
        >
          {/* Core Biography Headline */}
          <h1 className="font-display text-2xl lg:text-3xl xl:text-4xl font-normal leading-snug tracking-tight text-neutral-350">
            <span className="text-white font-medium">我是 {profile.name}</span> —— {profile.title}，热爱想象，也擅长把复杂问题拆解为可落地的设计与产品体验。
          </h1>

          {/* Sub-Bio Copy and Availability Status */}
          <div className="space-y-4">
            <p className="font-sans text-sm md:text-base text-neutral-400 leading-relaxed max-w-2xl">
              {profile.subBio}
            </p>
            <div className="flex md:flex-row flex-col md:items-center gap-4 text-xs font-mono text-neutral-500 pt-2">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse [animation-duration:2s]" />
                嘉兴大学 2022~2026
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="hidden md:inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse [animation-duration:2s]" />
                <span>常驻中国浙江、上海（太平洋时间）</span>
              </span>
            </div>
          </div>

          {/* Quick scroll guide */}
          <div className="pt-4 flex justify-start">
            <button
              onClick={onScrollToWorks}
              className="group flex items-center gap-3 text-xs font-mono text-neutral-400 hover:text-white uppercase tracking-widest transition duration-300"
              id="scroll-to-work-trigger"
            >
              <span>查看精选作品</span>
              <div className="rounded-full border border-neutral-800 bg-neutral-900 p-2 group-hover:bg-neutral-800 group-hover:translate-y-1 transition duration-300">
                <ArrowDown size={12} className="text-neutral-400 group-hover:text-white" />
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
