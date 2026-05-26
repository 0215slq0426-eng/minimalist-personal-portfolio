/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortfolioData } from './types';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: "丹妮拉·里瓦斯",
    title: "多领域设计师 / 创意前端工程师",
    bio: "我是丹妮拉——多领域设计师、爱做白日梦的理想主义者，也是以创意解决问题的人。目前常驻美国俄勒冈州波特兰。",
    subBio: "就读于工业设计系交互方向，擅长文创产品设计、可交互的数字界面、节日礼品包装设计，以及优雅的平面海报类设计方案。",
    avatarUrl: "/assets/avatar.jpg", // 将由 CSS 滤镜自动灰度处理
  },
  projects: [
    {
      id: "proj-1",
      title: "HourStack 数字化体验",
      category: "产品与体验（UI/UX）",
      tags: ["产品设计", "设计系统", "React 原型"],
      description: "为智能时间分配打造的一体化设计系统与协作日历工作台，显著优化任务排期流程。",
      details: "HourStack 需要一次统一的工作台重构，帮助团队以更精确的方式估算与追踪时间。我作为主导产品设计师，负责跨平台设计令牌（Design Tokens）、可拖拽交互的日历视图，以及强上下文的性能仪表盘设计，使排期摩擦降低了 35%。",
      imageUrl: "/assets/projects/cover-1507238691740.jpg",
      link: "https://hourstack.io",
      launchYear: "2025",
      client: "HourStack 公司",
      roles: ["主导产品设计师", "系统工程师"]
    },
    {
      id: "proj-2",
      title: "RushTranslate 网站架构升级",
      category: "创意技术",
      tags: ["Core Web Vitals", "Next.js", "微交互"],
      description: "高速、全响应的自助翻译下单门户，覆盖 60+ 语言，并具备母语质检流程与清爽的结算体验。",
      details: "为承载国际化文档下单量，我们彻底重构了 RushTranslate 的游客结算流程：将臃肿的 MVC 后端解耦为无头（Headless）的边缘渲染静态 React 流水线，并用 Framer Motion 构建细腻的响应式组件。最终首个有意义绘制（FMP）降至 1.2 秒，结算流失率明显下降。",
      imageUrl: "/assets/projects/muyu-1.png",
      link: "https://rushtranslate.com",
      launchYear: "2024",
      client: "RushTranslate",
      roles: ["主导前端开发", "UI 顾问"]
    },
    {
      id: "proj-3",
      title: "REI 合作社品牌活动体验",
      category: "编辑与品牌识别",
      tags: ["品牌识别", "印刷活动", "字体设计"],
      description: "以环形字标为核心的沉浸式季节活动，强化合作社成员的守护精神与户外探索价值。",
      details: "活动主题引导成员回溯并延展自己的户外足迹。我们设计了流动的环形品牌印章，象征季节轨道。我创作了可在生成式等高线轨迹上动态旋转的展示字体，并将可持续纸张的印刷包装与高对比数字 Lookbook 统一成一套视觉语言。",
      imageUrl: "/assets/projects/chatgpt-20260502-213418.png",
      link: "https://rei.com/co-op",
      launchYear: "2024",
      client: "REI Co-op",
      roles: ["艺术指导", "品牌策略"]
    },
    {
      id: "proj-4",
      title: "Aura 环境音景组件",
      category: "创意技术",
      tags: ["Web Audio API", "交互式 Canvas", "生成艺术"],
      description: "用于专注与冥想的视听交互生成器，可合成定制化的低频环境循环音。",
      details: "这是一个研究“声音专注技巧”的小项目。完全基于客户端 Web Audio 合成：用户在暗物质风格的网格画布上拖拽节点，即可在深棕噪、高清雨声实录与低频正弦波之间平滑变形，帮助进入更稳定的深度专注状态。",
      imageUrl: "/assets/projects/gemini-agl3zg.png",
      link: "https://aura-soundscapes.dev",
      launchYear: "2025",
      client: "个人实验项目",
      roles: ["独立开发者", "音频脚本设计"]
    },
    {
      id: "proj-5",
      title: "Chronos 瑞士编辑年鉴",
      category: "编辑与品牌识别",
      tags: ["编辑设计", "版式设计", "瑞士网格"],
      description: "以极致理性瑞士网格排版呈现高级制表“天文复杂功能机芯”的年度精装合集。",
      details: "这是一部以工程精神驱动的出版作品，致敬微型机械钟表工艺。全书 240+ 页厚质象牙纸，将高对比齿轮微距摄影与精密技术蓝图并置，并使用银色金属 Pantone 油墨印刷。设计过程对几何字体与空间层级保持近乎苛刻的自律。",
      imageUrl: "/assets/projects/wechat-20260525161939.jpg",
      launchYear: "2023",
      client: "Chronos 出版社",
      roles: ["主设计 / 书籍设计"]
    },
    {
      id: "proj-6",
      title: "Velo 运动表现仪表盘",
      category: "产品与体验（UI/UX）",
      tags: ["仪表盘", "实时图表", "Tailwind 设计"],
      description: "面向场地自行车教练的离线优先数据指挥台，可追踪生理压力与踏频等关键指标。",
      details: "教练需要在无网络环境下获得即时反馈。我将 Velo 设计为支持离线的 SQLite/PWA 架构，并在深色基底上使用高对比荧光图表。通过本地蓝牙信号，教练可低延迟查看运动员关键遥测指数。",
      imageUrl: "/assets/projects/jimeng-20260310-2284.jpg",
      launchYear: "2024",
      client: "Velo 协会",
      roles: ["界面设计师", "IoT 集成"]
    }
  ],
  experiences: [
    {
      id: "exp-1",
      company: "ClickUp Workspace Specialists",
      role: "高级交互设计师",
      period: "2023 - Present",
      current: true,
      description: "为 ClickUp 下一代协作文档核心团队打造更优雅的界面体验与模块化功能原型。",
      points: [
        "主导 ClickUp 文档的嵌套侧边栏改版，提升 240 万活跃工作空间的可读性指标。",
        "与核心工程团队制定更顺滑的 CSS / 动效标准，将文档启动时间缩短一半。",
        "推动设计系统令牌在工程团队落地，实现从 Figma 到可交互 Tailwind 组件的安全衔接。"
      ],
      skills: ["设计系统", "原型设计", "React", "Figma", "Framer Motion"]
    },
    {
      id: "exp-2",
      company: "HourStack Inc.",
      role: "主导 UI/UX 设计师 / 前端工程师",
      period: "2021 - 2023",
      current: false,
      description: "负责响应式 Web 应用的全生命周期设计，建立跨平台视觉一致性规范。",
      points: [
        "重构拖拽排期的核心交互组件，使全球周活预订量提升 40%。",
        "使用 TypeScript 编写复杂的客户端日历组件，确保协作排期时的高响应性。",
        "管理营销、投融资沟通与产品发布的视觉资产规范。"
      ],
      skills: ["产品设计", "TypeScript", "Vite", "动效设计", "敏捷协作"]
    },
    {
      id: "exp-3",
      company: "REI Co-op Creative Labs",
      role: "平面与品牌设计实习生",
      period: "2020 - 2021",
      current: false,
      description: "支持季节性印刷活动、字体方案与电商上线的视觉规范制定。",
      points: [
        "为 REI 全国季节性会员活动制作矢量印章与 Logo 变体。",
        "确保可持续印刷 Lookbook 与移动优先营销邮件的字体规范一致。",
        "在严格的编辑色彩空间标准下处理高对比产品摄影。"
      ],
      skills: ["艺术指导", "印刷制作", "字体设计", "Adobe 全家桶", "响应式版式"]
    }
  ],
  contact: {
    email: "daniela.rivas@designops.cc",
    phone: "+1 (503) 555-0142",
    wechat: "daniela_creative",
    wechatQrCode: "/assets/wechat-qr.png",
    location: "美国俄勒冈州波特兰（可全球远程合作）",
    availability: "2026 年 Q3/Q4 接受少量数字化咨询与高端自由职业合作。"
  }
};
