/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Settings, Moon, ChevronRight, Menu, X, ArrowUpRight } from 'lucide-react';
import { Profile } from '../types';

interface HeaderProps {
  profile: Profile;
  activeNav: string;
  setActiveNav: (tab: string) => void;
  onOpenEditor: () => void;
  onScrollToSection: (elementId: string) => void;
  showEditorControls?: boolean;
}

export default function Header({
  profile,
  activeNav,
  setActiveNav,
  onOpenEditor,
  onScrollToSection,
  showEditorControls = true
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { label: '作品', targetId: 'works-section' },
    { label: '关于', targetId: 'about-section' },
    { label: '联系', targetId: 'contact-section' }
  ];

  const handleNavClick = (targetId: string, label: string) => {
    setActiveNav(label);
    setMobileMenuOpen(false);
    onScrollToSection(targetId);
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-neutral-900 bg-neutral-950/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between" id="header-nav-container">
        {/* Logo Moniker */}
        <div 
          onClick={() => handleNavClick('works-section', '作品')}
          className="cursor-pointer group flex items-center gap-2"
          id="brand-logo"
        >
          <span className="font-display text-sm font-bold tracking-[0.25em] text-white">
            {profile.name}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-100 group-hover:scale-150 transition-transform duration-300" />
        </div>

        {/* Center Navigation Actions */}
        <nav className="hidden md:flex items-center gap-1.5" id="desktop-nav-group">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.targetId, item.label)}
              className={`px-4 py-2 font-mono text-xs tracking-widest uppercase transition-all duration-300 relative ${
                activeNav === item.label
                  ? 'text-white'
                  : 'text-neutral-500 hover:text-neutral-300'
              }`}
              id={`nav-link-${item.targetId}`}
            >
              {item.label}
              {activeNav === item.label && (
                <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-white" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Action Gates */}
        <div className="hidden md:flex items-center gap-4" id="header-right-actions">
          {/* Customizer Slider Panel Toggle */}
          {showEditorControls && (
            <button
              onClick={onOpenEditor}
              className="group flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-neutral-400 hover:text-white hover:border-neutral-600 transition duration-300"
              title="自定义资料信息"
              id="editor-toggle-btn"
            >
              <Settings size={12} className="group-hover:rotate-45 transition-transform" />
              <span>自定义</span>
            </button>
          )}

          {/* Grayscale Visual Indicator */}
          <div className="flex items-center text-neutral-500 p-2 border border-neutral-900 rounded-full" title="黑白主题已启用">
            <Moon size={14} className="text-neutral-300" />
          </div>

          <button
            onClick={() => handleNavClick('contact-section', '联系')}
            className="inline-flex items-center gap-1 rounded-md border border-white bg-white px-4 py-1.5 font-display text-xs font-semibold text-neutral-950 hover:bg-transparent hover:text-white transition duration-300"
            id="header-cta-btn"
          >
            联系
            <ChevronRight size={13} />
          </button>
        </div>

        {/* Mobile Action Hub Button */}
        <div className="flex md:hidden items-center gap-2">
          {/* Customizer button on mobile directly */}
          {showEditorControls && (
            <button
              onClick={onOpenEditor}
              className="b-1 p-2 rounded bg-neutral-900 text-neutral-300 hover:text-white"
              id="mobile-customize-btn"
              title="自定义"
            >
              <Settings size={14} />
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded border border-neutral-800 bg-neutral-900 p-2 text-neutral-400 focus:outline-none"
            id="mobile-menu-trigger"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drops */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-900 bg-neutral-950 px-6 py-4 space-y-3" id="mobile-dropdown-menu">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.targetId, item.label)}
              className={`block w-full py-2.5 text-left font-mono text-xs uppercase tracking-widest ${
                activeNav === item.label ? 'text-white font-medium' : 'text-neutral-500'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-neutral-900 flex flex-col gap-2.5">
            {showEditorControls && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEditor();
                }}
                className="flex w-full items-center justify-between rounded bg-neutral-900 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-neutral-300"
              >
                <span>个人资料自定义</span>
                <Settings size={12} />
              </button>
            )}
            <button
              onClick={() => handleNavClick('contact-section', '联系')}
              className="flex w-full items-center justify-between rounded bg-white px-4 py-2.5 font-display text-xs font-bold text-neutral-950"
            >
              <span>立即联系</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
