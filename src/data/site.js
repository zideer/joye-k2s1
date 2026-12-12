export const site = {
  title: '于佳宜成长日记',
  english: "Joye's Little Big World",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童成长故事系列。于佳宜的幼儿园中班上学期，35 篇成长日记：妈妈去万达商场上班，奶奶每天接送，爷爷带我去钓鱼，新同学杜一菲和外教娜塔莎老师来了，远方的好朋友魏佳悦在无锡等我们。',
  semester: '幼儿园中班上学期',
  semesterCode: 'K2-S1',
  schoolYear: '2023—2024 学年',
  kindergarten: '星光国际幼儿园',
  className: '中一班',
  storyCount: 35,
  chapterCount: 5,
  friendCount: 6,
  baseUrl: 'https://zideer.github.io/joye-k2s1',
  repoName: 'joye-k2s1',
  copyrightYear: 2024,
  ageRange: '4—5 岁 · 亲子共读',
  theme: '好奇一点点，勇敢一点点，长大一点点。',
  motto: '你好，中班！我是于佳宜。'
};

const stagePlan = [
  { stage: '幼儿园', grades: ['K1', 'K2', 'K3'] },
  { stage: '小学', grades: ['G1', 'G2', 'G3', 'G4', 'G5', 'G6'] }
];

const chineseNames = {
  K1: '小班',
  K2: '中班',
  K3: '大班',
  G1: '一年级',
  G2: '二年级',
  G3: '三年级',
  G4: '四年级',
  G5: '五年级',
  G6: '六年级'
};

export const seriesPlan = stagePlan.flatMap(({ stage, grades }) =>
  grades.flatMap((grade) =>
    ['S1', 'S2'].map((half, halfIndex) => {
      const code = `${grade}-${half}`;
      const done = ['K1-S1', 'K1-S2', 'K2-S1'].includes(code);
      const name = `${chineseNames[grade]}${halfIndex === 0 ? '上' : '下'}学期`;
      return {
        code,
        stage,
        grade: chineseNames[grade],
        semester: name,
        status: done ? 'done' : 'planned',
        stories: done ? 35 : null,
        note: done ? '已发布' : '规划中'
      };
    })
  )
);
