/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Profile, Experience } from '../types';
import { Briefcase, Calendar, MapPin, GraduationCap, Award, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutSectionProps {
  profile: Profile;
  experiences: Experience[];
}

export default function AboutSection({ profile, experiences }: AboutSectionProps) {
  // Extract a general set of unique expertise categories
  const expertises = [
    { title: "文创产品设计", desc: "从用户场景与文化符号出发，打造兼具实用性与情感共鸣的文创产品体系，并持续优化落地工艺与用户体验细节。" },
    { title: "交互设计", desc: "从用户旅程地图到交互原型、微交互反馈、多端响应式适配与信息层级的精细打磨。" },
    { title: "平面设计", desc: "通过视觉叙事、定制 Logo / 图形符号、矢量插画与跨渠道规范，让品牌视觉保持一致与可扩展。" }
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 border-t border-neutral-900" id="about-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Column: Personal Narrative / Bio */}
        <div className="col-span-1 lg:col-span-5 space-y-10" id="about-general-info">
          
          {/* Section Indicator */}
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-white" />
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
              关于我
            </h2>
          </div>

          <div className="space-y-6 text-left">
            <p className="font-display text-lg lg:text-xl font-normal leading-relaxed text-neutral-205">
              我相信好的设计从不依赖刻意装饰，而是版式秩序的诚实表达与信息层级的顺畅阅读。我擅长将多元且复杂的创意内容，梳理为优雅凝练、层级清晰的视觉版式架构。
            </p>
            <p className="text-neutral-400 text-sm leading-relaxed">
              具备扎实的设计理论基础，熟练使用 Adobe Photoshop、Adobe Illustrator、Adobe After Effects、Figma 等软件，扩展设计工具技能。擅长通过数据分析和用户反馈优化设计方案，热衷于研究前沿设计趋势，喜欢参与设计社区讨论，持续提升自身设计思维与创新能力。
            </p>
          </div>

          {/* Core Areas of Practice (Bento-like list) */}
          <div className="space-y-4 pt-4" id="practice-bento-list">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-bold border-b border-neutral-900 pb-2 text-left">
              擅长方向
            </h3>
            <div className="space-y-4 text-left">
              {expertises.map((exp, index) => (
                <div key={index} className="space-y-1">
                  <h4 className="font-display text-sm font-semibold text-neutral-200 flex items-center gap-2">
                    <span className="font-mono text-[10px] text-neutral-500">0{index + 1}</span>
                    {exp.title}
                  </h4>
                  <p className="text-neutral-400 text-xs leading-relaxed pl-5">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Static Awards or Certifications (Creative add-on) */}
          <div className="space-y-3 pt-4 text-left" id="awards-listing">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-bold border-b border-neutral-900 pb-2">
              荣誉与认可
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="flex flex-col justify-between gap-1 min-h-[44px]">
                <p className="font-display font-medium text-neutral-300 leading-snug line-clamp-2">米兰设计周 · 中国高校设计学科师生优秀作品展</p>
                <p className="font-mono text-[10px] text-neutral-500">国家二等奖 · 2025</p>
              </div>
              <div className="flex flex-col justify-between gap-1 min-h-[44px]">
                <p className="font-display font-medium text-neutral-300 leading-snug line-clamp-2">大学生工业设计竞赛</p>
                <p className="font-mono text-[10px] text-neutral-500">校级二等奖 · 2024</p>
              </div>
              <div className="flex flex-col justify-between gap-1 min-h-[44px]">
                <p className="font-display font-medium text-neutral-300 leading-snug line-clamp-2">大学生英语四级</p>
                <p className="font-mono text-[10px] text-neutral-500">总分453分</p>
              </div>
              <div className="flex flex-col justify-between gap-1 min-h-[44px]">
                <p className="font-display font-medium text-neutral-300 leading-snug line-clamp-2">国家普通话测试</p>
                <p className="font-mono text-[10px] text-neutral-500">二级甲等</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Work Career Timeline */}
        <div className="col-span-1 lg:col-span-7 space-y-10" id="experience-timeline-group">
          <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
            <div className="flex items-center gap-3">
              <Briefcase size={14} className="text-neutral-400" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                职业经历
              </h3>
            </div>
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
              精选经历
            </span>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 before:right-auto before:-z-10 before:w-[1px] before:bg-neutral-900">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-8 group"
                id={`timeline-card-${exp.id}`}
              >
                {/* Visual Timeline Bulb Indicator */}
                <span className={`absolute left-1.5 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-neutral-950 transition-all duration-300 ${
                  exp.current 
                    ? 'bg-neutral-100 scale-125 ring-4 ring-neutral-900/60' 
                    : 'bg-neutral-800 group-hover:bg-neutral-400'
                }`} />

                {/* Timeline Card */}
                <div className="rounded-lg border border-neutral-900 hover:border-neutral-850 bg-neutral-950/40 p-5 space-y-4 hover:bg-neutral-900/30 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div className="text-left">
                      <h4 className="font-display font-bold text-base text-neutral-100 group-hover:text-white transition duration-200">
                        {exp.role}
                      </h4>
                      <p className="font-semibold text-xs text-neutral-400 mt-1">
                        {exp.company}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 self-start font-mono text-[11px] font-medium text-neutral-500 bg-neutral-910 px-2.5 py-1 rounded-sm">
                      <Calendar size={11} /> {exp.period}
                    </span>
                  </div>

                  <p className="text-neutral-400 text-xs leading-relaxed text-left">
                    {exp.description}
                  </p>

                  {/* Bullet Achievements */}
                  {exp.points && exp.points.length > 0 && (
                    <ul className="space-y-2 text-left pl-1">
                      {exp.points.map((point, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-xs text-neutral-400 leading-normal">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-neutral-600 shrink-0" />
                          <span className="text-neutral-400">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Executed Stack Capsule Pills */}
                  {exp.skills && exp.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.skills.map((skill, index) => (
                        <span key={index} className="rounded-sm bg-neutral-900 px-2 py-1 font-mono text-[9px] uppercase text-neutral-500">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
