import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const crafts = [
  {
    id: 'porcelain',
    kicker: '青花瓷',
    title: '白瓷盘上的蓝色花朵',
    image: 'images/scenes/porcelain.webp',
    alt: '冬天的窗边，奶奶的白瓷盘上画着蓝色的花，佳宜趴在桌边看盘子上的花纹，阳光照在盘沿上',
    stories: [22, 23],
    lead: '奶奶有一只白瓷盘，盘子上画着蓝色的花。那些花不像真的花，倒像在水里慢慢飘。',
    paragraphs: [
      '米老师说，这种白底蓝花的瓷器，叫青花瓷。蓝色原来不是颜料，而是一种叫“钴”的东西，画在白色的瓷胎上，再放进很热很热的窑里烧。烧出来以后，蓝色就住进盘子里了。',
      '我们在纸盘上画自己的青花瓷。有人画花，有人画小鱼，方嘉桐画的花外面围着一圈轮子。米老师说，青花瓷上的花纹没有一定之规，瓶子上的缠枝、盘子里的山水、碗边的一圈小点，都是人一笔一笔想出来的。',
      '佳宜画了一朵很大的花，花瓣一层一层，中间留了一个白白的圆。她说，那是花的心。'
    ],
    activities: ['看一看家里带蓝色花纹的碗和盘子', '用蓝色蜡笔在白色纸盘上画一圈花纹', '找一找：花纹是对称的，还是随便长的？'],
    safety: '真实的瓷器很脆，小朋友看的时候要两只手捧，或者请大人拿。'
  },
  {
    id: 'tie-dye',
    kicker: '扎染',
    title: '一块布变成了彩虹',
    image: 'images/scenes/tie-dye.webp',
    alt: '教室里，孩子们把白布用皮筋扎成小团，放进蓝色的染料盆里，桌上铺着旧报纸，米老师在旁边帮忙',
    stories: [24, 25],
    lead: '一块白布，折一折，扎一扎，放进颜色里。打开的时候，谁也猜不到里面藏着什么。',
    paragraphs: [
      '扎染的“扎”，就是把布用线或皮筋紧紧捆起来。被捆住的地方，颜色进不去，打开以后就会留下白白的印子。捆得紧一点，印子清楚；捆得松一点，颜色会慢慢渗进去，边缘毛茸茸的。',
      '中一班的桌子上铺着旧报纸，大家穿上反穿衣。米老师帮我们把皮筋扎紧，又提醒：染料不能弄到眼睛里，手上有小伤口要告诉大人。',
      '佳宜做了一块小手帕。她本来想扎一个圆，打开以后却像一朵有五片花瓣的花。她愣了一下，然后笑了：“它自己长成这样的。”这块手帕后来被她叠好，放进了去无锡的背包。'
    ],
    activities: ['用厨房纸巾和食用色素做一次小小的扎染', '试试把布折成三角形、长条，看看打开有什么不同', '猜一猜：捆在里面的部分，会是什么颜色？'],
    safety: '染料由大人准备；小朋友戴好围裙和手套，不把染料往脸上抹，做完先洗手。'
  },
  {
    id: 'tanghulu',
    kicker: '糖葫芦',
    title: '教室里飘出了甜香味',
    image: 'images/scenes/tanghulu.webp',
    alt: '冬天的教室门口，老师傅在桌上制作糖葫芦，孩子们隔着一小段距离看，红红的山楂串摆在白盘子里',
    stories: [26, 27],
    lead: '糖在锅里冒小泡的时候，整间教室都安静了一下。然后，甜香味就飘过来了。',
    paragraphs: [
      '做糖葫芦，要先把山楂洗干净、擦干，再用竹签一颗一颗串起来。最重要的是一锅糖：糖加水，慢慢熬，熬到颜色变浅、泡泡变密。太早了，糖会粘牙；太晚了，糖会发苦。',
      '蘸糖的时候，老师傅捏着竹签，把山楂串在糖里飞快地转一圈，再放到抹了油的盘子上。冬天的冷空气一吹，糖壳很快就变硬了，亮晶晶的。',
      '小朋友们坐在自己的位置上，手放在膝盖上，看大人操作。佳宜分到一小串，她没有马上咬，先举起来对着窗户看：红色的山楂外面，裹着一层透明的、亮亮的壳。'
    ],
    activities: ['看看糖在热水里怎么慢慢化开', '用红色圆片纸和竹签做一串“纸糖葫芦”', '尝一尝：糖壳是脆的，还是软的？'],
    safety: '熬糖、蘸糖必须由大人操作。热糖浆非常烫，小朋友要坐在安全距离外，不靠近锅边，也不拿着竹签跑。'
  }
];

const craftSection = (craft, index) => `
  <article class="craft" id="${craft.id}" style="--craft-index:${index}">
    <figure class="craft__image">
      <img src="${asset(craft.image)}" alt="${escapeHTML(craft.alt)}" width="1024" height="768" loading="lazy" />
      <figcaption>${icon('sparkle')} ${craft.kicker} · 中一班的冬天</figcaption>
    </figure>
    <div class="craft__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>第 ${String(index + 1).padStart(2, '0')} 种颜色</p>
      <h2>${craft.title}</h2>
      <p class="craft__lead">${escapeHTML(craft.lead)}</p>
      ${craft.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
      <div class="craft__activities">
        <h3>${icon('clover')} 可以一起做的小事</h3>
        <ul>${craft.activities.map((activity) => `<li>${escapeHTML(activity)}</li>`).join('')}</ul>
      </div>
      <p class="craft__safety">${icon('sun')} ${escapeHTML(craft.safety)}</p>
      <div class="craft__stories">
        ${craft.stories
          .map((id) => {
            const story = getStoryById(id);
            return `<a class="craft__story" href="#/stories/${story.id}">
              <span>第 ${String(story.id).padStart(2, '0')} 篇</span>
              <strong>${escapeHTML(story.title)}</strong>
              ${icon('arrowRight')}
            </a>`;
          })
          .join('')}
      </div>
    </div>
  </article>
`;

const springSection = () => `
  <section class="section spring-feature" id="spring">
    <div class="spring-feature__grid">
      <figure class="spring-feature__image">
        <img src="${asset('images/scenes/spring-festival.webp')}" alt="春节前的中一班教室：窗户上贴着红色窗花，天花板挂着红灯笼，桌上摆着饺子，孩子们在老师旁边看" width="1024" height="768" loading="lazy" />
        <figcaption>${icon('sun')} 幼儿园里的春节</figcaption>
      </figure>
      <div class="spring-feature__copy">
        <p class="eyebrow"><span class="eyebrow__line"></span>第四个颜色 · 中国红</p>
        <h2>窗花、饺子，和一条纸做的小龙</h2>
        <p>春节前，中一班挂起了红灯笼。窗户上贴了窗花，有的是小马，有的是小鹿，杨依鹿剪的那一张像一条裙子。大家还一起包了饺子，张申浦自告奋勇当“灯笼小队长”。</p>
        <p>2024 年是龙年。佳宜和朋友们用红纸做了一条小龙，龙身一节一节，每一节上都画着一个人的小愿望。米老师说，龙是中国人的一个老朋友，它住在故事里，也住在过年的时候。</p>
        <a class="text-link" href="#/stories/34">读《幼儿园里的春节》 ${icon('arrowRight')}</a>
      </div>
    </div>
  </section>
`;

const relatedStories = () => {
  const ids = [22, 24, 26, 27, 34];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>把这个专题读完</p>
          <h2>五个关于颜色和年味的故事</h2>
        </div>
        <a class="text-link" href="#/stories?category=culture">按“传统文化”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </section>
  `;
};

export const culturePage = {
  title: '传统文化专题',
  description: '青花瓷、扎染、糖葫芦和幼儿园里的春节：中班上学期的传统文化小专题，记录佳宜和中一班的朋友们怎样看、怎样做、怎样安全地参与。',
  render: () => `
    <div class="page page--culture">
      <section class="special-hero special-hero--culture">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>传统文化小专题</p>
            <h1>蓝白、花布，<br />和甜甜的糖葫芦</h1>
            <p class="special-hero__lead">这个冬天，中一班的教室里有三种颜色：瓷盘上的蓝、扎染布上的彩虹，还有糖葫芦的红。它们不是课本上的名词，是奶奶的盘子、自己扎的手帕，和一次安静的等待。</p>
            <nav class="special-hero__nav" aria-label="专题内容">
              <a href="#porcelain">青花瓷</a>
              <a href="#tie-dye">扎染</a>
              <a href="#tanghulu">糖葫芦</a>
              <a href="#spring">春节</a>
            </nav>
            <a class="button button--primary" href="#/stories/22">从白瓷盘开始 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image">
            <img src="${asset('images/scenes/porcelain.webp')}" alt="冬天的窗边，奶奶的白瓷盘上画着蓝色的花，佳宜趴在桌边看盘子上的花纹" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sparkle')} 一只白瓷盘，一朵蓝色的花</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">传统文化不一定在很远的地方。它可能在奶奶的柜子里，在米老师铺好旧报纸的桌子上，也在冬天一锅慢慢冒泡的糖里。</p>
          <p>这个专题把第 22—27 篇和第 34 篇放在一起，记录中一班怎样认识青花瓷、做扎染、看糖葫芦，也在幼儿园里过了一个春节。每一件事都保留了小朋友能做的部分，也划清了必须由大人来做的边界。</p>
        </section>

        ${crafts.map((craft, index) => craftSection(craft, index)).join('')}
        ${springSection()}
        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>我们怎样写“传统文化”</h2>
            <p>不把传统写成需要背诵的知识点，也不为了好看而省略安全边界。小朋友可以看、可以摸、可以画、可以问；熬糖、用火、拿尖锐工具，由大人来。故事里的每一种颜色，都来自真实的生活经验。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};
