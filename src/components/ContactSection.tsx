/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ContactInfo } from '../types';
import { Mail, Phone, MessageSquare, Copy, Check, QrCode, ClipboardCheck, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactSectionProps {
  contact: ContactInfo;
}

export default function ContactSection({ contact }: ContactSectionProps) {
  const [copyingField, setCopyingField] = useState<string | null>(null);
  const [isWechatQrOpen, setIsWechatQrOpen] = useState(false);
  const fieldLabelMap: Record<string, string> = {
    email: '邮箱',
    phone: '电话',
    wechat: '微信'
  };

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopyingField(label);
    setTimeout(() => {
      setCopyingField(null);
    }, 2500);
  };

  const contactChannels = [
    {
      id: 'email',
      name: '邮箱',
      value: contact.email,
      icon: <Mail className="text-white shrink-0" size={18} />,
      actionLabel: '复制并写邮件',
      actionType: 'mail',
      url: `mailto:${contact.email}`,
      description: '通常会在 12–24 个工作小时内回复。'
    },
    {
      id: 'phone',
      name: '电话',
      value: contact.phone,
      icon: <Phone className="text-white shrink-0" size={18} />,
      actionLabel: '拨打电话',
      actionType: 'phone',
      url: `tel:${contact.phone}`,
      description: '常年静音，建议首选其他两项，我随时在。'
    },
    {
      id: 'wechat',
      name: '微信',
      value: contact.wechat,
      icon: <MessageSquare className="text-white shrink-0" size={18} />,
      actionLabel: '扫码添加微信',
      actionType: 'wechat',
      url: '#',
      description: '移动端直接沟通，适合快速讨论。'
    }
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 border-t border-neutral-900 text-left" id="contact-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left column heading text */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-white" />
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
              联系我
            </h2>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-2xl font-bold text-neutral-100 tracking-tight leading-snug">
              让我们一起打造下一次数字化愿景。
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              我始终以热忱之心深耕平面与工业设计，专注视觉视觉版式、产品结构、文创包装等创作方向，诚挚期待工作机会、项目合作与设计交流，欢迎通过任意方式与我取得联系。
            </p>
          </div>
        </div>

        {/* Right column: The Three required fields Grid */}
        <div className="lg:col-span-7 space-y-5" id="contact-methods-group">
          {contactChannels.map((chan) => (
            <div
              key={chan.id}
              className="group relative rounded-xl border border-neutral-900 bg-neutral-950 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-neutral-800 hover:bg-neutral-900/10 transition-all duration-300"
              id={`contact-card-${chan.id}`}
            >
              <div className="flex items-start gap-4">
                {/* Channel Icon Container */}
                <div className="rounded-lg border border-neutral-850 bg-neutral-900 p-3 group-hover:bg-neutral-800 transition duration-300 shrink-0">
                  {chan.icon}
                </div>
                
                {/* Details layout */}
                <div className="space-y-1">
                  <p className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase font-bold">
                    {chan.name}
                  </p>
                  <p className="font-display font-medium text-neutral-105 group-hover:text-white transition duration-200">
                    {chan.value}
                  </p>
                  <p className="text-neutral-450 text-xs leading-none">
                    {chan.description}
                  </p>
                </div>
              </div>

              {/* Action buttons list */}
              <div className="flex flex-wrap items-center gap-2 self-start md:self-center">
                {/* Copy Text Value Action */}
                <button
                  onClick={() => handleCopyText(chan.value, chan.id)}
                  className="rounded border border-neutral-850 bg-neutral-900 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-wider text-neutral-400 hover:text-white hover:bg-neutral-800 transition flex items-center gap-1.5"
                  id={`copy-contact-${chan.id}`}
                  title="复制到剪贴板"
                >
                  {copyingField === chan.id ? (
                    <>
                      <Check size={11} className="text-emerald-400 animate-pulse" />
                      <span className="text-emerald-400 font-bold">已复制</span>
                    </>
                  ) : (
                    <>
                      <Copy size={11} />
                      <span>复制</span>
                    </>
                  )}
                </button>

                {/* Direct Action triggers */}
                {chan.actionType === 'wechat' ? (
                  <button
                    onClick={() => setIsWechatQrOpen(true)}
                    className="rounded bg-white hover:bg-neutral-200 text-neutral-950 px-3.5 py-1.5 font-display text-[10.5px] font-bold transition flex items-center gap-1.5"
                    id="trigger-wechat-popup"
                  >
                    <QrCode size={12} />
                    <span>扫码</span>
                  </button>
                ) : (
                  <a
                    href={chan.url}
                    className="rounded bg-white hover:bg-neutral-200 text-neutral-950 px-3.5 py-1.5 font-display text-[10.5px] font-bold transition flex items-center gap-1.5"
                    id={`link-contact-${chan.id}`}
                  >
                    <span>{chan.actionType === 'mail' ? '写邮件' : '拨打电话'}</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WeChat QR Scan modal */}
      <AnimatePresence>
        {isWechatQrOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden" id="wechat-modal-canvas">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWechatQrOpen(false)}
              className="absolute inset-0 bg-neutral-950/90 backdrop-blur-sm"
              id="wechat-backdrop"
            />

            {/* QR Card dialog container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-sm rounded-xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl space-y-6"
              id="wechat-dialog"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="text-left">
                  <p className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest font-bold">微信联系</p>
                  <h4 className="font-display font-bold text-sm text-neutral-200 mt-0.5">微信二维码</h4>
                </div>
                <button
                  onClick={() => setIsWechatQrOpen(false)}
                  className="rounded-full bg-neutral-950 border border-neutral-800 p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 transition"
                >
                  <X size={14} />
                </button>
              </div>

              {/* QR Image with sketch/duotone frame */}
              <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-neutral-950 border border-neutral-850">
                <div className="relative h-44 w-44 bg-neutral-900 rounded overflow-hidden flex items-center justify-center border border-neutral-800">
                  <picture>
                    {contact.wechatQrCode?.startsWith('/assets/') && (
                      <source
                        srcSet={contact.wechatQrCode.replace(/\.(jpe?g|png)$/i, '.webp')}
                        type="image/webp"
                      />
                    )}
                    <img
                      src={contact.wechatQrCode}
                      alt="微信二维码"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-300"
                      decoding="async"
                      loading="lazy"
                    />
                  </picture>
                  {/* Subtle target alignment grid overlay */}
                  <div className="absolute inset-2 border-2 border-neutral-100/10 pointer-events-none rounded border-dashed" />
                </div>
                <p className="font-mono text-[10px] text-neutral-400 mt-4 tracking-wider uppercase bg-neutral-900 px-3 py-1 rounded">
                  微信号：<span className="text-white font-semibold">{contact.wechat}</span>
                </p>
              </div>

              {/* Scanning details instructions */}
              <div className="rounded-lg bg-neutral-950/40 border border-neutral-850/60 p-3.5 flex items-start gap-3 text-xs text-neutral-400 text-left">
                <CheckCircle2 size={15} className="mt-0.5 text-neutral-200 shrink-0" />
                <div className="space-y-1">
                  <p className="text-neutral-200 font-medium">如何扫码添加：</p>
                  <p className="text-[11px] leading-relaxed text-neutral-400">
                    打开微信，点击右上角 <span className="text-white font-medium">“+”</span>，选择 <span className="text-white font-medium">“扫一扫”</span>，将手机摄像头对准二维码即可添加。
                  </p>
                </div>
              </div>

              {/* Footer action */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleCopyText(contact.wechat, 'wechat')}
                  className="flex-1 rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 font-mono text-[10.5px] uppercase tracking-wider text-neutral-300 hover:text-white hover:bg-neutral-900 transition flex items-center justify-center gap-1.5"
                >
                  <Copy size={11} /> 
                  <span>{copyingField === 'wechat' ? '已复制！' : '复制微信号'}</span>
                </button>
                <button
                  onClick={() => setIsWechatQrOpen(false)}
                  className="flex-1 rounded-md bg-white hover:bg-neutral-200 text-neutral-950 px-3 py-2 font-display text-[10.5px] font-bold transition"
                >
                  好的
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Embedded toast in overlay */}
      <AnimatePresence>
        {copyingField && copyingField !== 'wechat' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="fixed bottom-8 right-8 bg-white text-neutral-900 p-3 rounded-lg shadow-xl font-mono text-xs font-bold flex items-center gap-2 z-40 border border-neutral-200"
            id="floating-clipboard-toast"
          >
            <CheckCircle2 size={14} className="text-emerald-500 animate-pulse" />
            <span>已复制{fieldLabelMap[copyingField as string] ?? copyingField}到剪贴板！</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
