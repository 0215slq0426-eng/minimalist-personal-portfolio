/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PortfolioData, Project, Experience } from '../types';
import { X, Settings, Plus, Trash2, RotateCcw, AlertCircle, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LiveEditorPanelProps {
  data: PortfolioData;
  onChange: (updatedData: PortfolioData) => void;
  onReset: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function LiveEditorPanel({ data, onChange, onReset, isOpen, onClose }: LiveEditorPanelProps) {
  const [activeSubsection, setActiveSubsection] = useState<'profile' | 'projects' | 'experience' | 'contact'>('profile');

  // Local helper alerts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Modify Profile Basic Fields
  const handleProfileFieldChange = (key: string, value: string) => {
    onChange({
      ...data,
      profile: {
        ...data.profile,
        [key]: value
      }
    });
  };

  // Modify Contact Basic Fields
  const handleContactFieldChange = (key: string, value: string) => {
    onChange({
      ...data,
      contact: {
        ...data.contact,
        [key]: value
      }
    });
  };

  // Project Actions
  const handleAddProject = () => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      title: "新的创意项目",
      category: "产品与体验（UI/UX）",
      tags: ["Figma", "React"],
      description: "用一句话概述核心交付物或关键指标成果。",
      details: "更详细地描述客户目标、你解决的技术/设计挑战，以及最终交付的结果与影响。",
      imageUrl: "https://images.unsplash.com/photo-1541462608141-27b2c7453c67?auto=format&fit=crop&q=80&w=800&h=600",
      launchYear: "2026",
      client: "新客户 / 新项目",
      roles: ["主设计师"]
    };

    onChange({
      ...data,
      projects: [newProj, ...data.projects]
    });
    showToast("已添加空白项目卡片！");
  };

  const handleUpdateProject = (index: number, updatedProj: Project) => {
    const updatedProjects = [...data.projects];
    updatedProjects[index] = updatedProj;
    onChange({
      ...data,
      projects: updatedProjects
    });
  };

  const handleDeleteProject = (id: string) => {
    onChange({
      ...data,
      projects: data.projects.filter(p => p.id !== id)
    });
    showToast("已删除项目卡片。");
  };

  // Work Experience Actions
  const handleAddExperience = () => {
    const newExp: Experience = {
      id: `exp-${Date.now()}`,
      company: "Innovate Labs",
      role: "主创设计师",
      period: "2025 - Present",
      current: true,
      description: "为新一代数字化交互打造可扩展的模块化视觉资产与用户界面。",
      points: [
        "主导界面规范定义，显著提升用户留存与体验一致性。",
        "使用 React 搭建轻量原型体系，加速用户测试迭代。"
      ],
      skills: ["React", "UI/UX", "品牌设计"]
    };

    onChange({
      ...data,
      experiences: [newExp, ...data.experiences]
    });
    showToast("已新增一条经历。");
  };

  const handleUpdateExperience = (index: number, updatedExp: Experience) => {
    const updatedExpList = [...data.experiences];
    updatedExpList[index] = updatedExp;
    onChange({
      ...data,
      experiences: updatedExpList
    });
  };

  const handleDeleteExperience = (id: string) => {
    onChange({
      ...data,
      experiences: data.experiences.filter(exp => exp.id !== id)
    });
    showToast("已删除该条经历。");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-start overflow-hidden" id="live-editor-overlay">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60"
            id="live-editor-backdrop"
          />

          {/* Panel Container */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 24, stiffness: 180 }}
            className="relative z-10 w-full max-w-md border-r border-neutral-800 bg-neutral-950 p-6 shadow-2xl flex flex-col h-full"
            id="live-editor-canvas"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Settings className="text-white animate-spin-slow" size={20} />
                <h2 className="font-display text-sm font-semibold text-neutral-100 uppercase tracking-widest">
                  实时作品集编辑器
                </h2>
              </div>
              <button
                onClick={onClose}
                className="rounded-full bg-neutral-900 p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 transition"
                id="close-editor-btn"
              >
                <X size={16} />
              </button>
            </div>

            {/* Hint / Warning */}
            <div className="mb-4 rounded-lg bg-neutral-900/60 border border-neutral-800/80 p-3 flex items-start gap-2.5 text-xs text-neutral-400">
              <AlertCircle size={15} className="mt-0.5 text-emerald-400 shrink-0" />
              <div>
                <span className="font-medium text-neutral-200">本地保存模式：</span>
                你做的任何修改都会立即保存到浏览器本地存储中（LocalStorage）。可直接在输入框里修改试试。
              </div>
            </div>

            {/* Subsection Select Tabs */}
            <div className="grid grid-cols-4 gap-1 bg-neutral-900 rounded-lg p-1 text-xs mb-5 shrink-0">
              {(['profile', 'projects', 'experience', 'contact'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveSubsection(tab)}
                  className={`py-1.5 rounded-md font-mono capitalize transition-all ${
                    activeSubsection === tab
                      ? 'bg-neutral-800 text-white font-medium shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                >
                  {tab === 'contact' ? '联系' : tab === 'profile' ? '资料' : tab === 'projects' ? '作品' : '经历'}
                </button>
              ))}
            </div>

            {/* Scrollable Sub-Form inputs */}
            <div className="flex-1 overflow-y-auto space-y-5 pr-1 py-1 text-xs">
              {activeSubsection === 'profile' && (
                <div className="space-y-4">
                  <h3 className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest font-semibold border-b border-neutral-800 pb-1">
                    基本信息
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">名称</label>
                      <input
                        type="text"
                        value={data.profile.name}
                        onChange={e => handleProfileFieldChange('name', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 font-sans focus:outline-none focus:border-neutral-500"
                        placeholder="例如：丹妮拉·里瓦斯"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">标题 / 职位</label>
                      <input
                        type="text"
                        value={data.profile.title}
                        onChange={e => handleProfileFieldChange('title', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 font-sans focus:outline-none focus:border-neutral-500"
                        placeholder="例如：多领域设计师 / 前端工程师"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">简介（主文本）</label>
                      <textarea
                        rows={3}
                        value={data.profile.bio}
                        onChange={e => handleProfileFieldChange('bio', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 font-sans focus:outline-none focus:border-neutral-500"
                        placeholder="例如：我是……（一句话介绍你自己）"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">补充说明（副文本）</label>
                      <textarea
                        rows={3}
                        value={data.profile.subBio || ''}
                        onChange={e => handleProfileFieldChange('subBio', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 font-sans focus:outline-none focus:border-neutral-500"
                        placeholder="例如：可远程合作 • 曾任职于……"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">头像图片链接（会自动灰度处理）</label>
                      <input
                        type="text"
                        value={data.profile.avatarUrl}
                        onChange={e => handleProfileFieldChange('avatarUrl', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 font-mono text-[11px] focus:outline-none focus:border-neutral-500"
                        placeholder="HTTPS 图片链接"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeSubsection === 'projects' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-1">
                    <h3 className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">
                      精选作品（{data.projects.length}）
                    </h3>
                    <button
                      onClick={handleAddProject}
                      className="inline-flex items-center gap-1.5 text-[10px] bg-white text-black px-2 py-1 rounded hover:bg-neutral-200 transition font-mono font-bold"
                    >
                      <Plus size={10} /> 添加项目
                    </button>
                  </div>

                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                    {data.projects.map((proj, idx) => (
                      <div key={proj.id} className="rounded-lg border border-neutral-850 bg-neutral-900/40 p-3 space-y-3 relative">
                        <button
                          onClick={() => handleDeleteProject(proj.id)}
                          className="absolute top-2.5 right-2 text-neutral-500 hover:text-red-400 p-1 rounded-md transition"
                        >
                          <Trash2 size={13} />
                        </button>
                        <p className="font-mono text-[9px] text-neutral-500 font-bold">项目编号：#{proj.id.substring(0,6)}</p>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-neutral-500">标题</label>
                            <input
                              type="text"
                              value={proj.title}
                              onChange={e => handleUpdateProject(idx, { ...proj, title: e.target.value })}
                              className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-neutral-500">分类</label>
                            <select
                              value={proj.category}
                              onChange={e => handleUpdateProject(idx, { ...proj, category: e.target.value })}
                              className="w-full rounded bg-neutral-950 border border-neutral-800 px-2 py-1.5 text-neutral-200"
                            >
                              <option value="产品与体验（UI/UX）">产品与体验（UI/UX）</option>
                              <option value="创意技术">创意技术</option>
                              <option value="编辑与品牌识别">编辑与品牌识别</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-500">简介（摘要）</label>
                          <input
                            type="text"
                            value={proj.description}
                            onChange={e => handleUpdateProject(idx, { ...proj, description: e.target.value })}
                            className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-500">详细描述（案例）</label>
                          <textarea
                            rows={3}
                            value={proj.details}
                            onChange={e => handleUpdateProject(idx, { ...proj, details: e.target.value })}
                            className="w-full rounded bg-neutral-955 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-neutral-500">年份</label>
                            <input
                              type="text"
                              value={proj.launchYear}
                              onChange={e => handleUpdateProject(idx, { ...proj, launchYear: e.target.value })}
                              className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-neutral-500">客户 / 组织</label>
                            <input
                              type="text"
                              value={proj.client || ''}
                              onChange={e => handleUpdateProject(idx, { ...proj, client: e.target.value })}
                              className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-neutral-500">图片链接</label>
                            <input
                              type="text"
                              value={proj.imageUrl}
                              onChange={e => handleUpdateProject(idx, { ...proj, imageUrl: e.target.value })}
                              className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200 font-mono text-[10px]"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-neutral-500">项目链接</label>
                            <input
                              type="text"
                              value={proj.link || ''}
                              onChange={e => handleUpdateProject(idx, { ...proj, link: e.target.value })}
                              className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200 font-mono text-[10px]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-500">标签（逗号分隔）</label>
                          <input
                            type="text"
                            value={proj.tags.join(', ')}
                            onChange={e => handleUpdateProject(idx, { ...proj, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                            className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSubsection === 'experience' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-1">
                    <h3 className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">
                      职业经历（{data.experiences.length}）
                    </h3>
                    <button
                      onClick={handleAddExperience}
                      className="inline-flex items-center gap-1.5 text-[10px] bg-white text-black px-2 py-1 rounded hover:bg-neutral-200 transition font-mono font-bold"
                    >
                      <Plus size={10} /> 添加经历
                    </button>
                  </div>

                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                    {data.experiences.map((exp, idx) => (
                      <div key={exp.id} className="rounded-lg border border-neutral-850 bg-neutral-900/40 p-3 space-y-3 relative">
                        <button
                          onClick={() => handleDeleteExperience(exp.id)}
                          className="absolute top-2.5 right-2 text-neutral-500 hover:text-red-400 p-1 transition"
                        >
                          <Trash2 size={13} />
                        </button>
                        <p className="font-mono text-[9px] text-neutral-500 font-bold">经历序号：#{idx + 1}</p>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-neutral-500">公司 / 组织</label>
                            <input
                              type="text"
                              value={exp.company}
                              onChange={e => handleUpdateExperience(idx, { ...exp, company: e.target.value })}
                              className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-neutral-500">职位</label>
                            <input
                              type="text"
                              value={exp.role}
                              onChange={e => handleUpdateExperience(idx, { ...exp, role: e.target.value })}
                              className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-neutral-500">时间段</label>
                            <input
                              type="text"
                              value={exp.period}
                              onChange={e => handleUpdateExperience(idx, { ...exp, period: e.target.value })}
                              className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                            />
                          </div>
                          <div className="flex items-center gap-2 pt-5">
                            <input
                              type="checkbox"
                              id={`current-job-${exp.id}`}
                              checked={exp.current}
                              onChange={e => handleUpdateExperience(idx, { ...exp, current: e.target.checked })}
                              className="accent-white scale-110"
                            />
                            <label htmlFor={`current-job-${exp.id}`} className="text-neutral-400 cursor-pointer">当前任职</label>
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-500">职责概述</label>
                          <input
                            type="text"
                            value={exp.description}
                            onChange={e => handleUpdateExperience(idx, { ...exp, description: e.target.value })}
                            className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-500">成果要点（每行一条）</label>
                          <textarea
                            rows={3}
                            value={exp.points.join('\n')}
                            onChange={e => handleUpdateExperience(idx, { ...exp, points: e.target.value.split('\n').filter(Boolean) })}
                            className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200 font-sans"
                            placeholder="要点 1&#10;要点 2"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-500">关键技能（逗号分隔）</label>
                          <input
                            type="text"
                            value={exp.skills.join(', ')}
                            onChange={e => handleUpdateExperience(idx, { ...exp, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                            className="w-full rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1.5 text-neutral-200"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSubsection === 'contact' && (
                <div className="space-y-4">
                  <h3 className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest font-semibold border-b border-neutral-800 pb-1">
                    联系方式（必填：邮箱、电话、微信）
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">邮箱</label>
                      <input
                        type="email"
                        value={data.contact.email}
                        onChange={e => handleContactFieldChange('email', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 focus:outline-none focus:border-neutral-500"
                        placeholder="name@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">电话</label>
                      <input
                        type="text"
                        value={data.contact.phone}
                        onChange={e => handleContactFieldChange('phone', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 focus:outline-none focus:border-neutral-500"
                        placeholder="+86 138 0000 0000"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">微信号</label>
                      <input
                        type="text"
                        value={data.contact.wechat}
                        onChange={e => handleContactFieldChange('wechat', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 focus:outline-none focus:border-neutral-500"
                        placeholder="your_wechat_id"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">微信二维码图片链接</label>
                      <input
                        type="text"
                        value={data.contact.wechatQrCode}
                        onChange={e => handleContactFieldChange('wechatQrCode', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 font-mono text-[10px] focus:outline-none focus:border-neutral-500"
                        placeholder="HTTPS 图片链接"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">所在地</label>
                      <input
                        type="text"
                        value={data.contact.location}
                        onChange={e => handleContactFieldChange('location', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 focus:outline-none focus:border-neutral-500"
                        placeholder="城市，国家/地区"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-450 font-medium mb-1">合作说明</label>
                      <textarea
                        rows={3}
                        value={data.contact.availability}
                        onChange={e => handleContactFieldChange('availability', e.target.value)}
                        className="w-full rounded bg-neutral-900 border border-neutral-850 px-3 py-2 text-neutral-100 focus:outline-none focus:border-neutral-500"
                        placeholder="例如：2026 年接受合作"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Actions Footer */}
            <div className="sticky bottom-0 bg-neutral-950 border-t border-neutral-800 pt-4 mt-4 flex items-center justify-between gap-3 shrink-0">
              <button
                onClick={() => {
                  onReset();
                  showToast("已恢复为默认模板内容！");
                }}
                className="flex items-center gap-1 px-3 py-2 rounded border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-900 transition font-mono font-medium"
                id="reset-portfolio-btn"
              >
                <RotateCcw size={13} /> 恢复默认模板
              </button>
              <button
                onClick={onClose}
                className="flex items-center gap-1.5 bg-neutral-100 text-neutral-950 font-display font-semibold hover:bg-neutral-200 px-4 py-2 rounded text-xs tracking-wider transition"
                id="save-editor-btn"
              >
                <Save size={13} /> 关闭面板
              </button>
            </div>

            {/* Inner Floating Toast Notification */}
            <AnimatePresence>
              {toastMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute bottom-16 left-6 right-6 bg-emerald-500 text-neutral-950 p-2.5 rounded-md font-mono text-[10px] text-center font-bold tracking-wide z-50 shadow-lg border border-emerald-400"
                >
                  {toastMessage}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
