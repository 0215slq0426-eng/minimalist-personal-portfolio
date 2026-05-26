/**
 * 自动滚动作品图片栏（Marquee）
 * - 鼠标悬停暂停滚动
 * - 适用于展示作品图集/海报墙/项目快照
 */
import React from 'react';

interface AutoScrollGalleryProps {
  images: string[];
  title?: string;
  subtitle?: string;
}

export default function AutoScrollGallery({
  images,
  title = '作品图集',
  subtitle = '自动滚动展示（悬停可暂停），后续可直接替换为你的作品图片。'
}: AutoScrollGalleryProps) {
  if (!images || images.length === 0) return null;

  // 复制一份用于无缝循环
  const loopImages = [...images, ...images];

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 border-t border-neutral-900" id="gallery-strip">
      <div className="flex flex-col gap-2 mb-8">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-white" />
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-neutral-500 text-xs font-mono leading-relaxed max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>

      <div className="marquee" aria-label="作品图片滚动栏">
        <div className="marquee__track">
          {loopImages.map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className="marquee__item relative border border-neutral-900 bg-neutral-950 rounded-sm overflow-hidden flex items-center justify-center p-2"
            >
              <img
                src={src}
                alt={`作品图集 ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain transition-all duration-700"
                loading="lazy"
              />
              {/* 轻微网点肌理叠加（与整体风格一致） */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:18px_18px] mix-blend-overlay opacity-25" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
