import { chapters } from '../data/chapters.js';
import { site, seriesPlan } from '../data/site.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const principles = [
  {
    icon: 'clover',
    title: '原创，是第一原则',
    text: '星光国际幼儿园、于佳宜、米老师、魏佳悦、李文允、方嘉桐、杜一菲、杨依鹿、张申浦、娜塔莎老师，以及这 35 个故事，都是为这个系列独立创作的。不复制、不模仿、不仿写任何已有儿童文学的人物关系、标志性语言、口头禅与具体情节，也不使用任何已有作品的插画或角色形象。'
  },
  {
    icon: 'leaf',
    title: '成长藏在很小的事情里',
    text: '一个空出来的座位、一双站不稳的轮滑鞋、一句“你可以先当护士”。故事不追求惊天动地的转折，而是把一天认真看完：一个四岁多的小孩是怎么从“我不想”走到“我再试一次”的。'
  },
  {
    icon: 'heart',
    title: '不把孩子写成小大人',
    text: '佳宜会想妈妈、会舍不得朋友、会在生人面前后退半步。大人也会手忙脚乱：妈妈第一天上班会紧张，爸爸看路线会看很多遍，爷爷会把帽子戴错。每个人都在自己的速度里长大。'
  },
  {
    icon: 'book',
    title: '给亲子共读留位置',
    text: '每篇故事后的两个问题，不是阅读理解考试。参考答案只是给大人的扶手，真正重要的，是孩子说出的那个也许完全不同、却属于他自己的答案。'
  }
];

const catalog = () => `
  <div class="catalog">
    ${chapters
      .map(
        (chapter) => `
      <details class="catalog__chapter" style="--catalog-color:${chapter.color};--catalog-soft:${chapter.soft}">
        <summary>
          <span class="catalog__num">第 ${chapter.id} 章</span>
          <span class="catalog__title">${chapter.title}</span>
          <span class="catalog__range">${chapter.range} · ${getStoriesByChapter(chapter.id).length} 篇</span>
          <span class="catalog__toggle">${icon('chevronDown')}</span>
        </summary>
        <ol class="catalog__list">
          ${getStoriesByChapter(chapter.id)
            .map(
              (story) => `<li><a href="#/stories/${story.id}"><span>${String(story.id).padStart(2, '0')}</span>${escapeHTML(story.title)}</a></li>`
            )
            .join('')}
        </ol>
      </details>
    `
      )
      .join('')}
  </div>
`;

const sceneGallery = [
  { src: 'images/scenes/classroom.webp', label: '中一班的教室', note: '在二楼，窗台上摆着一排小植物' },
  { src: 'images/scenes/mall-nuts.webp', label: '万达三楼', note: '坚果柜台的香味，和轮滑场的风' },
  { src: 'images/scenes/skating.webp', label: '轮滑场地', note: '头盔、护膝，和第一次站稳的三秒钟' },
  { src: 'images/scenes/autumn-park.webp', label: '秋天的公园', note: '金色叶子、长椅和慢慢落下来的阳光' },
  { src: 'images/scenes/fishing.webp', label: '湖边的钓鱼位', note: '旧鱼竿、绿色小马扎，和放回去的小鱼' },
  { src: 'images/scenes/porcelain.webp', label: '窗边的白瓷盘', note: '蓝色的花，像在水里慢慢飘' },
  { src: 'images/scenes/tie-dye.webp', label: '扎染的桌子', note: '旧报纸、皮筋和一盆蓝色的染料' },
  { src: 'images/scenes/wuxi-old-town.webp', label: '惠山古镇', note: '青石路、白墙黑瓦和一座小石桥' },
  { src: 'images/scenes/spring-festival.webp', label: '春节的教室', note: '窗花、灯笼和一条纸做的小龙' }
];

const faqs = [
  {
    q: '现在发布了哪些学期？',
    a: '这是一个计划跨越十八个学期的长期系列。目前完整创作、完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）与 K2-S1（中班上学期），各 35 篇。其余学期只做世界观与时间线规划，不会用大纲、占位故事或重复内容冒充已经完成的正文。'
  },
  {
    q: '网站上的插画是怎么来的？',
    a: '全部插画都是为本系列单独生成的原创画面，存放在本站本地，不引用任何外部图片链接，也不使用任何已有出版物的插图。人物形象以同一份角色设定图为基准，尽量保持发型、服装与配色一致；无法实际生成的图片会标注“待生成”，不会用虚构结果充数。'
  },
  {
    q: '需要注册吗？会收集孩子的信息吗？',
    a: '不需要注册，也没有登录、后端或数据库。收藏、已读记录和字号偏好只保存在你自己的浏览器 localStorage 里，不会上传到任何服务器，也不会收集儿童个人信息。'
  },
  {
    q: '可以怎么读？',
    a: '可以按顺序从第 1 篇读到第 35 篇，也可以按章节、分类或关键词找。更适合亲子共读：读故事，聊两个问题，然后让孩子自己说说，他今天有没有也遇到类似的一小步。'
  },
  {
    q: '为什么佳宜说话这么简单？',
    a: '因为她才四岁多。这一册从四岁四个月写到四岁九个月，故事刻意保留了小小孩的短句、重复和具体想法：她会说“心里像少了一块拼图”，不会说“我懂得了友情的真谛”。这不是偷懒，而是这个系列最重要的真实感。'
  },
  {
    q: '魏佳悦为什么搬去无锡？',
    a: '因为她的爸爸工作地点变动，全家搬去了无锡。故事没有写家庭矛盾，也没有把搬家写成一场惩罚。搬家以后，她仍然通过画、信、视频和见面，留在朋友们的生活里。'
  }
];

export const aboutPage = {
  title: '关于我们',
  description: '《于佳宜成长日记》的创作手记：星光国际幼儿园的世界观、创作原则、K2-S1 目录、十八学期计划，以及这个纯静态网站的制作方式。',
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个系列</p>
            <h1>一个四岁多的小女孩，<br />走进了一个秋天。</h1>
            <p class="about-hero__lead">《于佳宜成长日记》是一套原创中文儿童成长故事。第三册记录于佳宜在幼儿园中班上学期的 35 天：妈妈去上班，奶奶接送放学，爷爷带她去钓鱼，一位好朋友去了无锡，一位新朋友坐进了教室。</p>
            <div class="about-hero__meta">
              <span>${icon('book')} K2-S1 · 35 篇</span>
              <span>${icon('user')} 4—5 岁 · 亲子共读</span>
              <span>${icon('clover')} 星光国际幼儿园 · 中一班</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/decorations/home.webp')}" alt="家里的书桌：摊开的图画本、蜡笔、一杯温水和窗台上的一盆小植物" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sun')} 一本翻开的书，一盒蜡笔，一整个秋天。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="world">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>世界观的起点</p>
            <h2>如果幼儿园是一张小地图</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>星光国际幼儿园</h3>
              <p>一所普通的城市幼儿园。中一班的教室在二楼，窗台上摆着一排小植物，门后贴着五条小约定。操场上有滑梯和沙池，美工区的桌子上总铺着旧报纸。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clock')}</span>
              <h3>2023—2024 学年 · 上学期</h3>
              <p>故事从九月的开学第一天开始，到二月除夕的一声“朋友还在”结束。开学还穿薄外套，深秋加上毛线帽，冬天是棉袄和围巾。日期、天气和衣物尽量连续，上一件小事会在下一周留下痕迹。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clover')}</span>
              <h3>中一班的一天</h3>
              <p>早上问好、自由玩、吃点心、做手工、吃午饭、午睡、等放学。星期二有轮滑课，星期五下午爷爷有时会来。一天重复很多遍，可是每一遍里，都有一点点不一样的事情发生。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “我们想记录的不是一个孩子如何变得优秀，而是一个孩子如何慢慢认识自己，也认识别人。”
            <cite>——《于佳宜成长日记》创作组</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
            <h2>把镜头放在小事旁边</h2>
            <p>二楼的教室、商场三楼的坚果柜台、一圈冰凉的轮滑场地、湖边的钓鱼位、扎染的桌子，还有冬天的一座古镇。这些地方很普通，但一个四岁多小孩的一天，大都发生在这里。</p>
          </div>
          <div class="scene-gallery">
            ${sceneGallery
              .map(
                (scene) => `<figure class="scene-card">
                  <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
                  <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="principles">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>创作原则</p>
            <h2>我们认真守住的四件事</h2>
            <p>这些原则决定了故事可以写什么，也决定了什么坚决不写。</p>
          </div>
          <div class="principles-grid">
            ${principles
              .map(
                (item, index) => `<article class="principles-grid__item">
                  <span class="principles-grid__num">0${index + 1}</span>
                  <span class="principles-grid__icon">${icon(item.icon)}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="catalog">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>K2-S1 完整目录</p>
            <h2>35 篇，一次看完</h2>
            <p>五个章节，每章七个小故事。点开任意一章，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="plan">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>长期计划</p>
            <h2>十八个学期，六百三十个小故事</h2>
            <p>从幼儿园小班到小学六年级，每年上下两个学期。每一学期 35 篇，跟着佳宜和朋友们一起长大。</p>
          </div>
          <div class="series-plan">
            ${seriesPlan
              .map(
                (semester) => `<div class="series-plan__item ${semester.status === 'done' ? 'is-done' : ''}">
                  <span class="series-plan__code">${semester.code}</span>
                  <span class="series-plan__name">${semester.semester}</span>
                  <span class="series-plan__status">${semester.status === 'done' ? '已发布 · 35 篇' : '规划中'}</span>
                </div>`
              )
              .join('')}
          </div>
          <p class="series-plan__note">${icon('leaf')} 我们只在正文真正完成、插画真正准备好之后，才会标记一个学期为“已发布”。规划中的学期不会提前生成虚构正文。</p>
        </section>

        <section class="about-section" id="site">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个网站</p>
            <h2>一个安静的纯静态小站</h2>
          </div>
          <div class="site-facts">
            <div class="site-facts__item">
              <span>${icon('book')}</span>
              <h3>不依赖后端</h3>
              <p>网站由 Vite 构建，使用原生 HTML、CSS 和 JavaScript。没有账号、数据库、追踪脚本，也没有收集任何个人信息。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('heart')}</span>
              <h3>收藏留在本地</h3>
              <p>收藏、阅读进度和字号偏好只保存在浏览器的 localStorage 中。换一台设备、换一个浏览器，它们不会跟着走。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('sun')}</span>
              <h3>所有图片都在本地</h3>
              <p>站内不引用任何外部图片链接。每张插画都以本地 WebP 文件加载，并为图片准备了替代文字与本地占位图。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供四档字号，故事默认在舒适的行宽里排版。</p>
            </div>
          </div>
          <div class="about-links">
            <a class="text-link" href="#/stories">开始读故事 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/characters">认识中一班的朋友们 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/wuxi">去一趟无锡 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/culture">看看传统文化专题 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="about-section" id="faq">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>常见问题</p>
            <h2>一些被问过的问题</h2>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (faq) => `<details class="faq-item">
                  <summary>${escapeHTML(faq.q)}<span>${icon('chevronDown')}</span></summary>
                  <p>${escapeHTML(faq.a)}</p>
                </details>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="dad-note">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>写信的人</p>
            <h2>佳宜爸爸的寄语</h2>
          </div>
          <div class="dad-note">
            <div class="dad-note__portrait">
              <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸：细框眼镜、浅蓝色连帽卫衣，手里拿着一本书，站在秋天的落叶里微笑" width="900" height="1200" loading="lazy" />
              <span>佳宜爸爸</span>
            </div>
            <div class="dad-note__body">
              <h3 id="dad-note-title">写给佳宜，也写给正在读的你</h3>
              <p>佳宜，翻着这些日记，爸爸常常会停下来，想起你说话时轻轻皱起的眉头，想起你跑过来抱住我时头发上阳光的味道。有些日子真实地发生过，有些是从那些日子里长出来的想象。无论哪一种，都是你长大的痕迹。</p>
              <p>你长得比爸爸翻日历的速度还快。昨天还够不到书架，今天已经会踮起脚；昨天还要我牵着手过马路，今天已经会回头说：“爸爸，我自己来。”爸爸一边为你高兴，一边又偷偷希望，时间能在你叫“爸爸”的那一声里，多停一会儿。</p>
              <p>爸爸看见过你蹲在路边看蚂蚁，看见过你把最后一颗糖分给朋友，也看见过你明明害怕，还是把手举起来。很多瞬间你也许早就忘了，爸爸却一直记得。</p>
              <p>爸爸希望，日记里的那个你——会好奇，会心软，也会在害怕的时候再试一次——能一直住在你心里。你可以不勇敢，可以犯错，可以慢一点，也可以在累了的时候回来。家不是要你考满分的地方，是你可以放心把眼泪和心事放下的地方。</p>
              <p>等你长大，再回头看这些日记，也许会觉得幼稚，也许会奇怪爸爸为什么记得这么清楚。没关系。爸爸只希望你能记得，曾经有一个人，那么认真地看见你、爱着你，认真到连你每一个普通的日子，都舍不得错过。</p>
              <p>爸爸会一直在你身后，做那个为你高兴、也随时等你回头的人。你慢慢长大，爸爸慢慢变老，但爱你这件事，不会变。</p>
              <p class="dad-note__sign">—— 佳宜爸爸</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('clover')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.semester} · ${site.semesterCode}</p>
            <p class="about-footer-card__small">本作品为原创虚构故事。人物、学校与事件均为创作，如有雷同纯属巧合。插画为原创 AI 生成画面，不使用任何已有出版物的插图或角色形象。</p>
            <span>© ${site.copyrightYear} Joye's Little Big World 创作组</span>
          </div>
        </aside>
      </div>
    </div>
  `
};
