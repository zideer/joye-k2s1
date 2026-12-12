import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const routeStops = [
  {
    id: 'train',
    kicker: '第一站 · 高铁',
    title: '从苏州到无锡，快得像翻一页书',
    image: 'images/scenes/wuxi-train.webp',
    alt: '高铁车厢里，佳宜和爸爸妈妈坐在靠窗的位置，桌板上放着给魏佳悦的画和小礼物，窗外的田野飞快往后退',
    paragraphs: [
      '出发前一天，爸爸把路线在手机上看了一遍又一遍。他说：“路要一段一段走，站要一个一个记。”妈妈把给佳悦的礼物装进背包：一片压好的金色叶子、一块扎染小手帕、一张糖葫芦的画。',
      '高铁开动以后，窗外的房子和树都往后退。佳宜把脸贴在窗户上，看见一条河闪了一下就不见了。李文允坐在旁边，把佳悦的纪念卡放在膝盖上，一只手一直按着。',
      '从苏州到无锡，只要很短的时间。可是对佳宜来说，这一路很长：她已经好几个月没有见到魏佳悦了。'
    ]
  },
  {
    id: 'old-town',
    kicker: '第二站 · 惠山古镇',
    title: '青石路、白墙、黑瓦，和一座小石桥',
    image: 'images/scenes/wuxi-old-town.webp',
    alt: '惠山古镇的冬天：青石板路两边是白墙黑瓦的老房子，一条小河从石桥下慢慢流过，佳宜和魏佳悦手拉手走在前面',
    paragraphs: [
      '惠山古镇的路是青石头的。冬天早上，石头有一点凉，踩上去“嗒嗒”响。两边的墙是白的，屋顶是黑的，小河从一座小石桥下面慢慢过去。',
      '魏佳悦走在前面，像一个小导游：“这边是卖泥人的，那边可以吃豆腐花。”她走两步就回头看一下，生怕朋友们跟丢了。',
      '两个妈妈跟在后面。佳悦妈妈背着相机，不催她们摆姿势，只说：“你们玩你们的，我拍我的。”'
    ]
  },
  {
    id: 'niren',
    kicker: '第三站 · 惠山泥人',
    title: '一个笑眯眯的“大阿福”',
    image: 'images/scenes/huishan-niren.webp',
    alt: '古镇泥人店里，架子上摆着大大小小的惠山泥人，魏佳悦把一个圆脸笑眯眯的泥人“大阿福”递到佳宜手里',
    paragraphs: [
      '泥人店的架子上，摆着好多圆脸、笑眯眯的小人。老板说，这是惠山泥人，最出名的一个叫“大阿福”。',
      '魏佳悦挑了一个，塞到佳宜手里：“这个给你。看见它就想起我。”佳宜两只手捧着，觉得它有一点沉，又有一点暖。',
      '佳宜把自己带来的礼物一样一样拿出来：金色的叶子、扎染手帕、糖葫芦的画。佳悦把叶子举到灯下看，说：“无锡也有银杏，可是这一片是苏州的。”'
    ]
  },
  {
    id: 'bridge',
    kicker: '第四站 · 石桥',
    title: '在桥上画一张画，约好下个月再画一张',
    image: 'images/chapters/chapter-5.webp',
    alt: '惠山古镇的青石路上，佳宜和魏佳悦手拉手走在白墙黑瓦之间，河水和石桥在身后，两位妈妈远远跟着',
    paragraphs: [
      '走到一座小石桥上，佳宜拿出画本。她画桥，画水，画水边一棵歪着长的树。魏佳悦在旁边画同一座桥，桥洞里多画了一条小鱼。',
      '“我们每个月画一张吧。”佳悦说，“你画苏州的，我画无锡的。等见面的时候交换。”',
      '佳宜点头。她把两张画并排放在桥栏上，风一吹，纸角轻轻翘起来。回去的高铁上，她终于哭了。不是伤心，是那种心里装得太满、只好从眼睛里流出来一点的哭。'
    ]
  }
];

const stopSection = (stop, index) => `
  <article class="stop" id="${stop.id}">
    <div class="stop__marker" aria-hidden="true"><span>${String(index + 1).padStart(2, '0')}</span></div>
    <figure class="stop__image">
      <img src="${asset(stop.image)}" alt="${escapeHTML(stop.alt)}" width="1536" height="1024" loading="lazy" />
    </figure>
    <div class="stop__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>${stop.kicker}</p>
      <h2>${stop.title}</h2>
      ${stop.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
    </div>
  </article>
`;

const relatedStories = () => {
  const ids = [29, 30, 31, 32, 33];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>把这次重逢读完</p>
          <h2>五个故事，一趟来回</h2>
        </div>
        <a class="text-link" href="#/stories?category=travel">按“远方与重逢”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </section>
  `;
};

export const wuxiPage = {
  title: '无锡之旅',
  description: '去无锡找魏佳悦：高铁、惠山古镇、青石路、惠山泥人和一次真正的重逢。中班上学期第五个章节的场景专题，所有画面与文字均为原创。',
  render: () => `
    <div class="page page--wuxi">
      <section class="special-hero special-hero--wuxi">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>远方与重逢 · 第 29—33 篇</p>
            <h1>坐上高铁，<br />去无锡找魏佳悦</h1>
            <p class="special-hero__lead">魏佳悦因为爸爸工作地点变动，搬去了无锡。这个冬天，佳宜一家和李文允一家坐上高铁去看她。青石路、白墙黑瓦、一只笑眯眯的泥人，还有两个女孩在桥上画下的同一座桥。</p>
            <div class="special-hero__meta">
              <span>${icon('sun')} 2024 年 1 月 13 日</span>
              <span>${icon('book')} 苏州 → 无锡</span>
              <span>${icon('heart')} 好朋友重逢</span>
            </div>
            <a class="button button--primary" href="#/stories/29">从出发那天读起 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image special-hero__image--wide">
            <img src="${asset('images/scenes/wuxi-old-town.webp')}" alt="惠山古镇的冬天：青石板路两边是白墙黑瓦的老房子，一条小河从石桥下慢慢流过，佳宜和魏佳悦手拉手走在前面" width="1536" height="1024" fetchpriority="high" />
            <figcaption>${icon('sun')} 惠山古镇 · 青石路和石桥</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">朋友搬走了，友情没有搬走。它换了一种样子：变成信、变成视频电话、变成一张高铁票，最后变成古镇石桥上的一次见面。</p>
          <p>这个专题按时间顺序记录这趟旅程：从苏州出发，到惠山古镇，到泥人店和小石桥，再回到苏州。故事里的魏佳悦没有消失，她只是住到了另一座城市，仍然在朋友们的日子里。</p>
        </section>

        <div class="stop-list">
          ${routeStops.map((stop, index) => stopSection(stop, index)).join('')}
        </div>

        <section class="reunion-note">
          <div class="reunion-note__head">
            <span class="reunion-note__icon">${icon('heart')}</span>
            <div>
              <p class="eyebrow"><span class="eyebrow__line"></span>回到苏州以后</p>
              <h2>“朋友还在”</h2>
            </div>
          </div>
          <p>一月二十日，魏佳悦一家来苏州，两家人一起吃了一顿饭。桌上有一盘无锡酱排骨，是佳悦妈妈带来的。大人们聊天，四个小孩在桌边挤成一排。那天没有人哭，佳宜把自己的蓝皮画本借给佳悦，里面抄着苏州的地址。</p>
          <p>春节前，中一班挂起了红灯笼。除夕晚上，佳宜和佳悦视频通话，一个在苏州，一个在无锡，两个人举着画本给对面看。窗外都放了烟花。佳宜说：“我们看见的是同一片天。”佳悦说：“新年快乐。”</p>
          <div class="reunion-note__links">
            <a class="text-link" href="#/stories/32">读《魏佳悦来苏州啦》 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/stories/35">读《新年到了，朋友还在》 ${icon('arrowRight')}</a>
          </div>
        </section>

        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>一点旅行小提醒</h2>
            <p>高铁站和古镇里人都很多，小朋友要一直牵着大人的手，约好“走散了在哪里等”。水边、石桥和台阶要慢慢走。惠山泥人是看的、捧的，不是拿来扔的。所有这些，故事里的大人都做了示范。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};
