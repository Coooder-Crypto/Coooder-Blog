export interface BlogCoverPlate {
  src: string;
  plateCode: string;
  caption: string;
  alt: {
    zh: string;
    en: string;
  };
}

export const blogCovers: Record<string, BlogCoverPlate> = {
  'ai-dev-bottleneck-is-feedback-loop': {
    src: '/static/images/blog/covers/ai-dev-bottleneck-is-feedback-loop.jpg',
    plateCode: 'ESSAY 01',
    caption: 'ESSAY 01 // VERIFICATION BOTTLENECK · 60.7% FEEDBACK LOOP',
    alt: {
      zh: '瑞士编辑部版画：轻快的制图笔尖与庞大的朱红校验迷宫形成对比，象征 AI 开发瓶颈转向验证与反馈回路',
      en: 'Swiss technical print contrasting a fast drafting nib with a vast vermilion verification labyrinth symbolizing the AI feedback-loop bottleneck',
    },
  },
  'context-compaction-is-not-summarization': {
    src: '/static/images/blog/covers/context-compaction-is-not-summarization.jpg',
    plateCode: 'ESSAY 02',
    caption: 'ESSAY 02 // CONTEXT COMPACTION · STRUCTURED STATE SCAFFOLD',
    alt: {
      zh: '瑞士编辑部版画：散落的手稿经螺旋压机重铸为带钴蓝脚手架与朱红状态锁心的精密几何立方体',
      en: 'Swiss technical print showing loose pages pressed into an interlocking architectural cube braced by cobalt scaffolding and a vermilion state keystone',
    },
  },
  'repo-may-no-longer-be-source-of-truth': {
    src: '/static/images/blog/covers/repo-may-no-longer-be-source-of-truth.jpg',
    plateCode: 'ESSAY 03',
    caption: 'ESSAY 03 // RUNTIME ENVIRONMENT AS CONTEXT CENTER',
    alt: {
      zh: '瑞士编辑部版画：居中活跃的穹顶运行环境与左下角折叠蓝图对照，象征运行环境成为新的上下文中心',
      en: 'Swiss technical print of a central living runtime observatory dome tethered by control lines to a smaller folded Git blueprint folio',
    },
  },
  'ai-native-engineering-design-for-agents': {
    src: '/static/images/blog/covers/ai-native-engineering-design-for-agents.jpg',
    plateCode: 'ESSAY 04',
    caption: 'ESSAY 04 // CONTEXT · EXECUTION · VERIFICATION STRATA',
    alt: {
      zh: '瑞士编辑部版画：专为机械制图臂设计的三层阶梯建筑切面，顶端由朱红拱顶石象征人类治理权',
      en: 'Swiss architectural cutaway of a three-tiered pavilion with cobalt guide rails for a mechanical arm and a vermilion governance keystone at the apex',
    },
  },
  'ai-coding-second-payment-and-knowledge-debt': {
    src: '/static/images/blog/covers/ai-coding-second-payment-and-knowledge-debt.jpg',
    plateCode: 'ESSAY 05',
    caption: 'ESSAY 05 // THE SECOND PAYMENT & COMPOUNDING KNOWLEDGE DEBT',
    alt: {
      zh: '瑞士编辑部版画：地平面上轻盈的现代主义建筑与地平面下庞大的倒金字塔桁架配重及朱红承压支点，象征 AI 写码背后的理解成本与知识债',
      en: 'Swiss architectural cutaway contrasting an airy modernist pavilion above ground with a massive subterranean inverted pyramid of beams resting on a vermilion stress fulcrum',
    },
  },
  'how-hermes-agent-self-improves': {
    src: '/static/images/blog/covers/how-hermes-agent-self-improves.jpg',
    plateCode: 'ESSAY 06',
    caption: 'ESSAY 06 // FOUR-LAYER MEMORY LOOP · FROZEN WEIGHTS CORE',
    alt: {
      zh: '瑞士编辑部版画：四层悬浮钟表刻度记忆环围绕不可变的炭黑晶核，由钴蓝螺旋反馈环贯通至顶部朱红提炼晶石',
      en: 'Swiss technical cutaway of four concentric horological memory strata surrounding a frozen black crystal core encircled by a cobalt feedback helix',
    },
  },
  'when-not-to-use-ai-agents': {
    src: '/static/images/blog/covers/when-not-to-use-ai-agents.jpg',
    plateCode: 'ESSAY 07',
    caption: 'ESSAY 07 // DETERMINISTIC RAIL VS OVER-ENGINEERED CONTRAPTION',
    alt: {
      zh: '瑞士编辑部版画：左侧简洁直达的钴蓝精密滑轨对比右侧被朱红栏杆拦停的繁复齿轮管道机械，象征务实选择确定性工作流',
      en: 'Swiss technical print contrasting a clean direct cobalt slide-rail on the left with an over-engineered Rube Goldberg machine halted by a vermilion stop-gate on the right',
    },
  },
  'agent-framework-comparison-guide': {
    src: '/static/images/blog/covers/agent-framework-comparison-guide.jpg',
    plateCode: 'ESSAY 08',
    caption: 'ESSAY 08 // AGENT FRAMEWORK SPECIMEN MATRIX & TRADEOFFS',
    alt: {
      zh: '瑞士编辑部版画：3×2 网格中陈列的六组模块化结构桁架底盘，配钴蓝丁字尺与两枚朱红卡尺标记，象征主流 Agent 框架的架构选型对照',
      en: 'Swiss architectural specimen board displaying six modular structural trusses in a 3x2 grid measured by a cobalt T-square and highlighted with vermilion calipers',
    },
  },
  'building-jarvis-personal-os-in-production': {
    src: '/static/images/blog/covers/building-jarvis-personal-os-in-production.jpg',
    plateCode: 'ESSAY 09',
    caption: 'ESSAY 09 // FIVE-LAYER PERSONAL OS · DUAL-TRACK SCHEDULING',
    alt: {
      zh: '瑞士编辑部版画：五层等轴测精密建筑剖面，顶部钴蓝信号管路与中央朱红治理棱镜贯通确定性与循环双轨，底座为炭黑账本基石，象征 Jarvis 个人 OS 的五层演进',
      en: 'Swiss isometric architectural cutaway of a five-tiered modular tower with cobalt signal conduits, a vermilion governance prism bridging dual rail tracks, and a charcoal ledger foundation representing Jarvis Personal OS',
    },
  },
};
