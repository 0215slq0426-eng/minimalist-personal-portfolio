/**
 * 其他作品图集（静态挂画墙）
 * - 静态展示：避免滚动时图片来不及加载
 * - 中线对齐：每张图以统一高度呈现，横向排布像“挂画”
 * - 顺序可打乱：用稳定的“伪随机”排序追求美感（每次刷新顺序保持一致）
 */
import React, { useMemo } from 'react';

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

  const arrangedImages = useMemo(() => {
    // 稳定 hash：保证“打乱但固定”
    const hash = (s: string) => {
      let h = 0;
      for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
      return h;
    };
    return [...images].sort((a, b) => hash(a) - hash(b));
  }, [images]);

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

      {/* 静态挂画墙：横向排布、自动换行、每张图中线对齐 */}
      <div
        className="flex flex-wrap items-center justify-center gap-4 md:gap-5 lg:gap-6"
        aria-label="其他作品图集（静态挂画墙）"
      >
        {arrangedImages.map((src, idx) => (
          // 如果同名 .webp 存在，优先让支持的浏览器加载 webp（更小、更快）
          // 注意：我们已在 public/assets/gallery 下批量生成了同名 .webp
          <figure
            key={`${src}-${idx}`}
            className="relative border border-neutral-900 bg-neutral-950 rounded-sm p-2 shadow-[0_12px_35px_rgba(0,0,0,0.35)] hover:-translate-y-0.5 transition-transform duration-300"
          >
            <picture>
              <source
                srcSet={src.replace(/\.(jpe?g|png)$/i, '.webp')}
                type="image/webp"
              />
              <img
                src={src}
                alt={`作品图集 ${idx + 1}`}
                referrerPolicy="no-referrer"
                decoding="async"
                // 首屏少量 eager，其余 lazy，避免一次性拉取几十张导致“很慢/卡住”
                loading={idx < 6 ? 'eager' : 'lazy'}
                className="block h-36 sm:h-40 md:h-44 lg:h-48 w-auto max-w-[86vw] object-contain"
              />
            </picture>
            {/* 轻微网点肌理叠加（与整体风格一致） */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:18px_18px] mix-blend-overlay opacity-20" />
          </figure>
        ))}
      </div>
    </section>
  );
}
