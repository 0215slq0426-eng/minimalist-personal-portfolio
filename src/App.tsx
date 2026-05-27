/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { PortfolioData, Project, ActiveTab } from './types';
import { INITIAL_PORTFOLIO_DATA } from './initialData';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import ProjectDetailsModal from './components/ProjectDetailsModal';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import AutoScrollGallery from './components/AutoScrollGallery';
import LiveEditorPanel from './components/LiveEditorPanel';
import { GALLERY_IMAGES } from './galleryImages';
import { Sparkles, Settings, ArrowUp, Github, ExternalLink, Calendar, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STORAGE_KEY = 'creative_portfolio_metadata_v3_zh';
const DEFAULT_AVATAR_URL = '/assets/avatar.jpg';
const DEFAULT_WECHAT_QR_URL = '/assets/wechat-qr.png';
const LEGACY_AVATAR_REGEX = /images\.unsplash\.com\/photo-1544005313-94ddf0286df2/i;
const LEGACY_WECHAT_QR_REGEX = /images\.unsplash\.com\/photo-1526304640581-d334cdbbf45e/i;
const FIGJAM_URL = 'https://www.figma.com/board/tp7U97IdYiefGt666NzRKE/Untitled?node-id=0-1&t=GAHLOq5w7sFFPLA9-1';
const WINDOWS_PATH_REGEX = /^[A-Za-z]:\\|^"[A-Za-z]:\\|^'[A-Za-z]:\\/;
const EDITOR_FLAG_KEY = 'portfolio_editor_enabled_v1';
const LEGACY_PROJECT_IMAGE_REPLACEMENTS: Array<{ test: RegExp; replaceWith: string }> = [
  {
    test: /images\.unsplash\.com\/photo-1460925895917-afdab827c52f/i,
    replaceWith: '/assets/projects/muyu-1.png'
  },
  {
    test: /images\.unsplash\.com\/photo-1507238691740-187a5b1d37b8/i,
    replaceWith: '/assets/projects/cover-1507238691740.jpg'
  },
  {
    test: /images\.unsplash\.com\/photo-1513542789411-b6a5d4f31634/i,
    replaceWith: '/assets/projects/chatgpt-20260502-213418.png'
  },
  {
    test: /images\.unsplash\.com\/photo-1550745165-9bc0b252726f/i,
    replaceWith: '/assets/projects/gemini-agl3zg.png'
  },
  {
    test: /images\.unsplash\.com\/photo-1522335789203-aabd1fc54bc9/i,
    replaceWith: '/assets/projects/wechat-20260525161939.jpg'
  },
  {
    test: /images\.unsplash\.com\/photo-1517649763962-0c623066013b/i,
    replaceWith: '/assets/projects/jimeng-20260310-2284.png'
  },
  {
    test: /\/assets\/projects\/jimeng-20260310-2284\.png/i,
    replaceWith: '/assets/projects/jimeng-20260310-2284.jpg'
  }
];

declare global {
  interface Window {
    // 通过 CDN 引入的 VanillaTilt 会挂到 window 上
    VanillaTilt?: {
      init: (elements: Element | NodeListOf<Element>, options?: Record<string, unknown>) => void;
    };
  }
}

export default function App() {
  // Core Portfolio Content State
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(INITIAL_PORTFOLIO_DATA);
  const [activeNav, setActiveNav] = useState<string>('作品');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);
  const [showEditorControls, setShowEditorControls] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  
  // Interactive Local clock
  const [currentTime, setCurrentTime] = useState<string>('06:45:22 UTC');

  // Load from LocalStorage
  useEffect(() => {
    // 编辑器权限控制：
    // - 默认：线上访客不可见
    // - 仅你自己：在浏览器地址后加 ?editor=1 访问一次，即可在该浏览器永久开启
    // - 关闭：加 ?editor=0 访问一次即可关闭
    try {
      const isLocal =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';
      const params = new URLSearchParams(window.location.search);
      const toggle = params.get('editor');
      if (toggle === '1') localStorage.setItem(EDITOR_FLAG_KEY, '1');
      if (toggle === '0') localStorage.removeItem(EDITOR_FLAG_KEY);

      const enabled = isLocal || localStorage.getItem(EDITOR_FLAG_KEY) === '1';
      setShowEditorControls(enabled);
      if (!enabled) setIsEditorOpen(false);
    } catch {
      // ignore
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as PortfolioData;
        // 兼容旧数据：如果头像仍是模板的 unsplash 图，则自动切换为当前项目内置头像
        const needsAvatarFix = parsed?.profile?.avatarUrl && LEGACY_AVATAR_REGEX.test(parsed.profile.avatarUrl);
        const needsWechatQrFix = parsed?.contact?.wechatQrCode && LEGACY_WECHAT_QR_REGEX.test(parsed.contact.wechatQrCode);
        const needsProjectImageFix = parsed?.projects?.some(p => {
          const raw = p?.imageUrl ?? '';
          return (raw && WINDOWS_PATH_REGEX.test(raw)) || LEGACY_PROJECT_IMAGE_REPLACEMENTS.some(r => r.test.test(raw));
        });

        if (needsAvatarFix || needsWechatQrFix || needsProjectImageFix) {
          const updated: PortfolioData = {
            ...parsed,
            profile: needsAvatarFix ? { ...parsed.profile, avatarUrl: DEFAULT_AVATAR_URL } : parsed.profile,
            contact: needsWechatQrFix ? { ...parsed.contact, wechatQrCode: DEFAULT_WECHAT_QR_URL } : parsed.contact,
            projects: needsProjectImageFix
              ? parsed.projects.map((p) => {
                  const raw = p?.imageUrl ?? '';
                  if (!raw) return p;

                  // 1) 兼容 Windows 本地路径：E:\xxx\2.jpg -> /assets/projects/2.jpg
                  if (WINDOWS_PATH_REGEX.test(raw)) {
                    const file = raw.replace(/^["']|["']$/g, '').split(/[\\/]/).pop() || '';
                    const normalized = file ? `/assets/projects/${file}` : raw;
                    return { ...p, imageUrl: normalized };
                  }

                  // 2) 兼容旧的外链模板图：unsplash -> 本地替换图
                  const hit = LEGACY_PROJECT_IMAGE_REPLACEMENTS.find(r => r.test.test(raw));
                  if (hit) return { ...p, imageUrl: hit.replaceWith };

                  return p;
                })
              : parsed.projects
          };
          setPortfolioData(updated);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } else {
          setPortfolioData(parsed);
        }
      }
    } catch (e) {
      console.error('Failed reading custom database values:', e);
    }
  }, []);

  // HMR/热更新场景下，React 会保留旧状态；这里保证刷新前也能即时替换头像
  useEffect(() => {
    setPortfolioData((prev) => {
      const needsAvatarFix = prev?.profile?.avatarUrl && LEGACY_AVATAR_REGEX.test(prev.profile.avatarUrl);
      const needsWechatQrFix = prev?.contact?.wechatQrCode && LEGACY_WECHAT_QR_REGEX.test(prev.contact.wechatQrCode);
      const needsProjectImageFix = prev?.projects?.some(p => {
        const raw = p?.imageUrl ?? '';
        return (raw && WINDOWS_PATH_REGEX.test(raw)) || LEGACY_PROJECT_IMAGE_REPLACEMENTS.some(r => r.test.test(raw));
      });

      if (needsAvatarFix || needsWechatQrFix || needsProjectImageFix) {
        const updated: PortfolioData = {
          ...prev,
          profile: needsAvatarFix ? { ...prev.profile, avatarUrl: DEFAULT_AVATAR_URL } : prev.profile,
          contact: needsWechatQrFix ? { ...prev.contact, wechatQrCode: DEFAULT_WECHAT_QR_URL } : prev.contact,
          projects: needsProjectImageFix
            ? prev.projects.map((p) => {
                const raw = p?.imageUrl ?? '';
                if (!raw) return p;

                if (WINDOWS_PATH_REGEX.test(raw)) {
                  const file = raw.replace(/^["']|["']$/g, '').split(/[\\/]/).pop() || '';
                  const normalized = file ? `/assets/projects/${file}` : raw;
                  return { ...p, imageUrl: normalized };
                }

                const hit = LEGACY_PROJECT_IMAGE_REPLACEMENTS.find(r => r.test.test(raw));
                if (hit) return { ...p, imageUrl: hit.replaceWith };

                return p;
              })
            : prev.projects
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      }
      return prev;
    });
  }, []);

  // Update dynamic clock matching US/Asia local zones
  useEffect(() => {
    const timer = setInterval(() => {
      const date = new Date();
      const timeStr = date.toLocaleTimeString('zh-CN', {
        hour12: false,
        timeZoneName: 'short'
      });
      setCurrentTime(timeStr);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Track scrolling to display the scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 405);
      
      // Basic Scroll Spy to highlight the active navbar tab
      const worksSection = document.getElementById('works-section');
      const aboutSection = document.getElementById('about-section');
      const contactSection = document.getElementById('contact-section');

      if (!worksSection || !aboutSection || !contactSection) return;

      const scrollPos = window.scrollY + 200;

      if (scrollPos >= contactSection.offsetTop) {
        setActiveNav('联系');
      } else if (scrollPos >= aboutSection.offsetTop) {
        setActiveNav('关于');
      } else {
        setActiveNav('作品');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 初始化 3D 倾斜按钮（VanillaTilt CDN）
  useEffect(() => {
    const initTilt = () => {
      const tilt = window.VanillaTilt;
      if (!tilt?.init) return;

      const els = document.querySelectorAll('.tilt-figjam-btn');
      els.forEach((el) => {
        // 避免重复初始化
        if ((el as any).vanillaTilt) return;
        tilt.init(el, {
          max: 15,
          speed: 400,
          glare: true,
          'max-glare': 0.4
        });
      });
    };

    const t = window.setTimeout(initTilt, 0);
    return () => window.clearTimeout(t);
  }, []);

  // Save changes to localstorage database
  const handlePortfolioUpdate = (updated: PortfolioData) => {
    setPortfolioData(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed syncing state internally:', e);
    }
  };

  // Reset to factory sample portfolio contents
  const handleResetToDefaults = () => {
    setPortfolioData(INITIAL_PORTFOLIO_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error('Failed executing reset operations:', e);
    }
  };

  // Smooth scroll animations fallback
  const handleScrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 作品图片滚动栏：优先使用独立图片列表；若为空，则回退到「项目封面图」
  const galleryImages = (GALLERY_IMAGES?.length ? GALLERY_IMAGES : portfolioData.projects.map(p => p.imageUrl))
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-neutral-400 selection:bg-white selection:text-black relative overflow-x-hidden">
      
      {/* Background ambient circular grids */}
      <div className="absolute inset-0 bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[400px] w-[400px] bg-neutral-900/10 blur-[130px] rounded-full pointer-events-none" />
      
      {/* Sticky Swiss Nav Header section */}
      <Header
        profile={portfolioData.profile}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        onOpenEditor={() => setIsEditorOpen(true)}
        showEditorControls={showEditorControls}
        onScrollToSection={handleScrollToSection}
      />

      <main className="relative pb-24">
        {/* Dynamic customized styling hints banner if changes made */}
        <AnimatePresence>
          {showEditorControls && isEditorOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-neutral-900 border-b border-neutral-800 text-center py-2.5 px-6 shrink-0 z-20"
            >
              <p className="font-mono text-[10.5px] text-neutral-450 tracking-wider">
                🔬 <span className="text-white font-semibold">动态预览已开启：</span>你可以在左侧设置面板中直接编辑，修改会实时同步到页面。
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Banner Area */}
        <Hero
          profile={portfolioData.profile}
          onScrollToWorks={() => handleScrollToSection('works-section')}
        />

        {/* Selected Projects Grid section */}
        <ProjectGrid
          projects={portfolioData.projects}
          onSelectProject={(p) => setSelectedProject(p)}
        />

        {/* FigJam 总入口按钮（放在两个 section 之间） */}
        <section className="mx-auto max-w-7xl px-6 pb-16">
          <div className="mx-auto w-full max-w-lg">
            <a
              href={FIGJAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="tilt-figjam-btn inline-flex w-full items-center justify-center rounded-md border border-neutral-800 bg-neutral-950 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-neutral-200 hover:text-white hover:border-neutral-600 transition duration-300 select-none"
              style={{ transformStyle: 'preserve-3d' }}
            >
              查看所有项目的 FIGJAM
            </a>
          </div>
        </section>

        {/* Bio & Timeline section */}
        <AboutSection
          profile={portfolioData.profile}
          experiences={portfolioData.experiences}
        />

        {/* Email, Phone, WeChat Contacts Section */}
        <ContactSection
          contact={portfolioData.contact}
        />
      </main>

      {/* 自动滚动作品图片栏 */}
      <AutoScrollGallery
        images={galleryImages}
        title="其他作品图集"
        subtitle="收录自行创作的各种作品及部分参与实习的公司作品。"
      />

      {/* Swiss grid Editorial Footer layout */}
      <footer className="border-t border-neutral-900 bg-neutral-950 py-12 px-6">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-xs text-neutral-500 font-mono">
          
          {/* Logo Name */}
          <div className="col-span-1 md:col-span-4 text-left space-y-2">
            <p className="text-white font-bold tracking-widest">{portfolioData.profile.name}</p>
            <p className="text-[10px] uppercase tracking-wider text-neutral-600">个人作品集</p>
          </div>

          {/* Environmental coordinates */}
          <div className="col-span-1 md:col-span-3 text-left space-y-2">
            <p className="uppercase tracking-wider text-neutral-600 font-bold">所在地</p>
            <p className="text-neutral-400">中国浙江 - 嘉兴</p>
            <p className="flex items-center gap-1.5 text-[11px] text-neutral-500 font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
              系统时钟：{currentTime}
            </p>
          </div>

          {/* Quick links */}
          <div className="col-span-1 md:col-span-2 text-left space-y-2">
            <p className="uppercase tracking-wider text-neutral-600 font-bold">快捷导航</p>
            <ul className="space-y-1">
              <li><button onClick={() => handleScrollToSection('works-section')} className="hover:text-white transition">01 / 作品</button></li>
              <li><button onClick={() => handleScrollToSection('about-section')} className="hover:text-white transition">02 / 关于</button></li>
              <li><button onClick={() => handleScrollToSection('contact-section')} className="hover:text-white transition">03 / 联系</button></li>
            </ul>
          </div>

          {/* Custom credits */}
          <div className="col-span-1 md:col-span-3 text-left md:text-right space-y-2">
            <div className="flex justify-start md:justify-end items-center gap-1 text-[9.5px] text-neutral-600 pt-1 md:mt-16">
              用 <Heart size={10} className="text-neutral-700 animate-pulse fill-neutral-700" /> 制作
            </div>
          </div>
        </div>
      </footer>

      {/* Side Customization Drawer Controls */}
      {showEditorControls && (
        <LiveEditorPanel
          data={portfolioData}
          onChange={handlePortfolioUpdate}
          onReset={handleResetToDefaults}
          isOpen={isEditorOpen}
          onClose={() => setIsEditorOpen(false)}
        />
      )}

      {/* Case Study Details Drawer Overlay */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Floating Action Buttons Area (Top anchor + Edit hook) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2">
        {/* Customize Trigger */}
        {showEditorControls && (
          <button
            onClick={() => setIsEditorOpen(true)}
            className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-950 shadow-xl border border-neutral-100 hover:bg-neutral-80 shadow-black/40 transition duration-300"
            id="floating-editor-trigger"
            title="个性化设置"
          >
            <Settings size={18} className="group-hover:rotate-90 transition-transform" />
            <span className="absolute right-14 scale-0 group-hover:scale-100 transition-all origin-right bg-neutral-900 border border-neutral-800 text-neutral-100 text-[10px] uppercase font-mono tracking-widest px-2.5 py-1.5 rounded shadow-lg whitespace-nowrap">
              个性化设置
            </span>
          </button>
        )}

        {/* Scroll Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white hover:border-neutral-600 shadow-xl transition duration-300"
              id="scroll-to-top-btn"
              title="回到顶部"
            >
              <ArrowUp size={16} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
