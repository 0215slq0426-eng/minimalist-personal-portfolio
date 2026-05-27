/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Project } from '../types';
import { ArrowRight, Sparkles, Filter, Eye } from 'lucide-react';

interface ProjectGridProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export default function ProjectGrid({ projects, onSelectProject }: ProjectGridProps) {
  const [filter, setFilter] = useState<string>('全部');

  const categories = ['全部', '产品与体验（UI/UX）', '创意技术', '编辑与品牌识别'];

  const filteredProjects = filter === '全部'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 border-t border-neutral-900" id="works-section">
      {/* Grid Section Header matching Daniela mockup */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-neutral-900">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-white" />
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
            精选作品
          </h2>
          <span className="font-mono text-[10px] text-neutral-500">（{filteredProjects.length} 项）</span>
        </div>

        {/* Dynamic Category Filter pills */}
        <div className="flex flex-wrap items-center gap-2" id="project-filters">
          <div className="flex items-center gap-2 mr-2 text-neutral-500 font-mono text-[10px] uppercase tracking-wider">
            <Filter size={11} /> 筛选：
          </div>
          {categories.map((cat, idx) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-wider transition-all duration-300 border ${
                filter === cat
                  ? 'bg-neutral-100 text-neutral-950 border-neutral-200 font-medium'
                  : 'bg-transparent text-neutral-500 border-neutral-900 hover:text-white hover:border-neutral-700'
              }`}
              id={`filter-${idx}`}
            >
              {cat === '全部'
                ? '查看全部'
                : cat === '产品与体验（UI/UX）'
                  ? '产品/体验'
                  : cat === '编辑与品牌识别'
                    ? '编辑/品牌'
                    : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Masonry / 瀑布流 */}
      <div
        className="columns-1 md:columns-2"
        style={{ columnGap: '3rem' }}
        id="projects-list-grid"
      >
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group cursor-pointer break-inside-avoid mb-12 inline-block w-full"
            id={`project-card-${project.id}`}
          >
            {/* Image Frame（保留完整画面，不裁切；高度随图片而变化） */}
            <div className="relative w-full overflow-hidden bg-neutral-950 border border-neutral-900 rounded-sm">
              <picture>
                {project.imageUrl?.startsWith('/assets/') && (
                  <source
                    srcSet={project.imageUrl.replace(/\.(jpe?g|png)$/i, '.webp')}
                    type="image/webp"
                  />
                )}
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                  loading="lazy"
                  decoding="async"
                />
              </picture>

              {/* Grid Overlay Detail */}
              <div className="absolute inset-0 bg-neutral-950/12 group-hover:bg-neutral-950/0 transition-colors duration-400" />
              
              {/* Micro hover interaction indicator */}
              <div className="absolute bottom-4 right-4 flex items-center justify-center h-10 w-10 rounded-full bg-neutral-900/90 border border-neutral-800 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                <Eye size={15} />
              </div>

              {/* Image Top-Left Corner Categorization */}
              <div className="absolute top-4 left-4 bg-neutral-950/80 border border-neutral-800 px-2.5 py-1 text-[9px] font-mono uppercase text-neutral-450 rounded shadow-md backdrop-blur-sm">
                {project.category}
              </div>
            </div>

            {/* Title & Descriptors Area */}
            <div className="space-y-2 text-left mt-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-neutral-100 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 flex items-center gap-2">
                  {project.title}
                  <ArrowRight size={13} className="text-neutral-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </h3>
                <span className="font-mono text-xs text-neutral-600">{project.launchYear}</span>
              </div>

              <p className="font-sans text-xs text-neutral-450 leading-relaxed line-clamp-2">
                {project.description}
              </p>

              {/* Tags row */}
              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="rounded bg-neutral-900 px-2 py-0.5 font-mono text-[9px] text-neutral-450 uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-20 border border-dashed border-neutral-900 rounded-lg" id="empty-projects-state">
          <p className="font-mono text-xs text-neutral-500">该分类下暂无项目。</p>
        </div>
      )}
    </section>
  );
}
