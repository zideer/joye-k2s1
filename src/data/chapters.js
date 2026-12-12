export const chapters = [
  {
    id: 1,
    title: '中班的新朋友',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '2023 年 9 月',
    theme: '升上中班，和旧朋友告别，和新朋友打招呼',
    intro:
      '开学了，我们的教室搬到了二楼。我的柜子高了一点点，我的人也高了一点点。可是魏佳悦要去无锡了，教室里又来了杜一菲，还有一位会唱 Hello 的娜塔莎老师。妈妈开始上班，放学来接我的人变成了奶奶。爷爷说，他是公园里的老队长。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '秋天的幼儿园门口，佳宜背着姜黄色书包走进中一班，米老师在门口笑着迎接，李文允和方嘉桐在前面等她',
    color: '#C99A55',
    soft: '#FBF0D7'
  },
  {
    id: 2,
    title: '妈妈上班啦',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '2023 年 9 月 — 11 月',
    theme: '万达商场、坚果香和周末的轮滑课',
    intro:
      '妈妈去万达商场上班了。她在三楼琦王花生卖坚果和零食，穿一件深红色的工作围裙。周末，我去商场看她，闻到核桃、腰果和开心果的香味。妈妈还给我报了轮滑课。第一次穿上轮滑鞋，我的脚像两块不听使唤的积木。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '商场三楼坚果柜台前，妈妈穿着工作围裙在称坚果，佳宜趴在玻璃柜边好奇地看，空气里像有香味',
    color: '#D08F62',
    soft: '#F9E8DA'
  },
  {
    id: 3,
    title: '爷爷的快乐时光',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '2023 年 11 月 — 12 月',
    theme: '钓鱼、银杏叶、影子和公园里的老队长',
    intro:
      '放学以后，爷爷有时候来幼儿园接我。他戴一顶旧鸭舌帽，拎着绿色的小马扎和旧鱼竿，说自己是公园老队长。我们在湖边钓鱼，钓到小鱼就放回去。爷爷钓不到，就说鱼儿今天在开会。我们捡金色叶子，比影子，看影子在湖里喝水。和李文允的爸爸比起来，爷爷的鱼竿旧旧的，笑起来却最大声。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '深秋公园的湖边，爷爷坐在绿色小马扎上握着旧鱼竿，佳宜戴着黄色毛线帽坐在旁边看水面，银杏叶落在他们周围',
    color: '#7F9674',
    soft: '#EDF2E8'
  },
  {
    id: 4,
    title: '蓝白、花布和甜甜的糖葫芦',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '2023 年 12 月 — 2024 年 1 月',
    theme: '青花瓷、扎染、糖葫芦和娜塔莎老师的红苹果',
    intro:
      '冬天的教室很暖和。奶奶给我看一只白瓷盘，上面的蓝色花朵像在水里飘。后来，米老师带我们在纸盘上画青花瓷，又把白布扎起来染颜色。打开布的时候，大家都“哇”了一声。再后来，教室里飘出了糖葫芦的香味。娜塔莎老师举着一个红苹果，说：red apple。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '冬天的教室手工桌上，白瓷盘、扎染手帕和红红的糖葫芦摆在一起，四个孩子围着桌子发出惊喜的笑',
    color: '#5C7FA3',
    soft: '#E8EFF7'
  },
  {
    id: 5,
    title: '远方的朋友和春节',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '2024 年 1 月 — 2 月',
    theme: '无锡重逢、惠山古镇和新年',
    intro:
      '一月的周末，我们坐高铁去无锡。魏佳悦在车站等我们，她好像高了一点，又好像一点也没变。惠山古镇的路是青石头的，白墙，黑瓦，小河从桥下慢慢过去。后来，佳悦一家也来苏州，我们一起吃了一顿饭。春节前，幼儿园挂起了红灯笼。新年到了，朋友还在。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '惠山古镇的青石路上，佳宜和魏佳悦手拉手走在白墙黑瓦之间，河水和石桥在身后，两位妈妈远远跟着',
    color: '#C9685E',
    soft: '#FAE7E3'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
