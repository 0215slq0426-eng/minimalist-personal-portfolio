/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Project } from '../types';
import { X, ExternalLink, Calendar, Briefcase, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  React.useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden" id="project-modal-container">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="absolute inset-0 bg-neutral-950/90 backdrop-blur-sm"
          id="project-modal-backdrop"
        />

        {/* Drawer Side Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative z-10 h-full w-full max-w-2xl border-l border-neutral-800 bg-neutral-900 shadow-2xl overflow-y-auto flex flex-col"
          id="project-modal-drawer"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-800 bg-neutral-900/90 p-6 backdrop-blur-md">
            <div>
              <p className="font-mono text-xs text-neutral-400 tracking-wider uppercase">{project.category}</p>
              <h2 className="font-display text-xl font-bold text-neutral-100 mt-1">{project.title}</h2>
            </div>
            <button
              id="close-modal-btn"
              onClick={onClose}
              className="group rounded-full border border-neutral-800 bg-neutral-950 p-2 text-neutral-400 hover:text-white transition duration-300"
            >
              <X size={18} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[16:9] w-full bg-neutral-955 overflow-hidden">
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
                className="h-full w-full object-cover sketch-effect group-hover:scale-105 transition-transform duration-700"
                decoding="async"
                loading="eager"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-80" />
          </div>

          {/* Inner Content */}
          <div className="flex-1 p-6 sm:p-8 space-y-8">
            {/* Quick Metadata Grid */}
            <div className="grid grid-cols-2 gap-4 border-b border-neutral-800 pb-6">
              <div>
                <span className="flex items-center gap-2 font-mono text-xs text-neutral-500 uppercase tracking-wider">
                  <Calendar size={13} className="text-neutral-400" /> 年份
                </span>
                <p className="font-display font-medium text-neutral-200 mt-1">{project.launchYear}</p>
              </div>
              {project.client && (
                <div>
                  <span className="flex items-center gap-2 font-mono text-xs text-neutral-500 uppercase tracking-wider">
                    <Briefcase size={13} className="text-neutral-400" /> 客户 / 合作方
                  </span>
                  <p className="font-display font-medium text-neutral-200 mt-1">{project.client}</p>
                </div>
              )}
            </div>

            {/* Project Synopsis */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-neutral-200">挑战与愿景</h3>
              <p className="text-neutral-300 leading-relaxed text-sm whitespace-pre-line">{project.details}</p>
            </div>

            {/* Role Assignment & Tags */}
            <div className="space-y-6 border-t border-neutral-800 pt-6">
              <div>
                <span className="flex items-center gap-2 font-mono text-xs text-neutral-500 uppercase tracking-wider mb-2">
                  <Tag size={13} className="text-neutral-400" /> 关键标签
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="rounded-full bg-neutral-800/65 px-2.5 py-1 text-xs text-neutral-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            {project.link && (
              <div className="border-t border-neutral-800 pt-6">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-display text-xs font-semibold text-neutral-950 hover:bg-neutral-200 transition duration-300 group shadow-lg"
                  id={`visit-project-${project.id}`}
                >
                  访问在线版本
                  <ExternalLink size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
