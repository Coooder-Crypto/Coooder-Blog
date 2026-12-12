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
};
