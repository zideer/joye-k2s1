import { chapters } from '../data/chapters.js';
import { friends, grownups } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryById, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const friendById = (id) => friends.find((friend) => friend.id === id);
const grownupById = (id) => grownups.find((person) => person.id === id);

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 中一班 · 2023—2024 学年上学期</p>
      <h1 class="hero__title">你好，中班！<br /><span class="hero__name">我是于佳宜。</span></h1>
      <p class="hero__subtitle">教室搬到了二楼，柜子高了一点点。妈妈去万达商场上班了，奶奶每天来接我，爷爷带我去公园钓鱼。还有一位好朋友去了无锡，一位新朋友坐进了我们的教室。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 开始读中班日记</a>
        <a class="button button--ghost" href="#/characters">${icon('user')} 认识我的朋友们</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>35</strong><span>篇成长日记</span></div>
        <div><strong>5</strong><span>个故事章节</span></div>
        <div><strong>6</strong><span>位中一班朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="秋天的幼儿园门口，佳宜背着姜黄色书包走进中一班，米老师蹲下来笑着迎接她，李文允和方嘉桐在旁边等她" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 我上中班啦</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} 中一班</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“我的柜子高了一点点，我的人也高了一点点。”</p>
        <span>—— 于佳宜，4 岁 4 个月</span>
      </div>
    </div>
  </section>
`;

const semesterIntro = () => `
  <section class="section semester-intro" id="semester">
    <p class="eyebrow"><span class="eyebrow__line"></span>这个学期</p>
    <h2>从“我上中班啦”，到“新年到了，朋友还在”</h2>
    <p class="semester-intro__lead">2023 年 9 月到 2024 年 2 月。开学时，魏佳悦还坐在教室里；放假前，我们已经坐着高铁去过无锡，又在幼儿园里一起过了春节。中间隔着的，是 35 个普通又不太普通的日子。</p>
    <div class="semester-intro__meta">
      <div><span>时间</span><p>2023 年 9 月 — 2024 年 2 月</p></div>
      <div><span>年龄</span><p>4 岁 4 个月 → 4 岁 9 个月</p></div>
      <div><span>家里的变化</span><p>妈妈上班 · 奶奶接送</p></div>
      <div><span>大事件</span><p>无锡重逢 · 幼儿园里的春节</p></div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friendById('joye');
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个四岁多的小女孩，心里的房间变多了</h2>
        <p>她喜欢轮滑课、爷爷的钓鱼竿和坚果柜台的香味。她会想妈妈，会舍不得朋友，也会在摔倒以后，拍拍裤子再站起来。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · 4 岁 4 个月 → 4 岁 9 个月</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识中一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const familyMember = (person) => `
  <a class="family-card" href="#/characters#${person.id}" style="--family-color:${person.color};--family-soft:${person.soft}">
    <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
    <div>
      <span>${person.role}</span>
      <h3>${person.name}</h3>
      <p>${escapeHTML(person.description.split('。')[0])}。</p>
    </div>
  </a>
`;

const familySection = () => {
  const mom = grownupById('mom');
  return `
    <section class="section family-feature" id="family">
      <div class="family-feature__top">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>我的家</p>
          <h2>妈妈去上班了，家里的钟表变了一点点</h2>
          <p>这个学期，妈妈开始去万达商场上班。她穿深红色的工作围裙，胸前别着工作牌。奶奶接过了接送我的任务，爷爷负责放学后的公园，爸爸负责周末的路线和远方的那趟高铁。</p>
          <a class="text-link" href="#/stories/8">读《妈妈在万达商场上班》 ${icon('arrowRight')}</a>
        </div>
        <figure class="family-feature__portrait">
          <img src="${asset(mom.image)}" alt="${escapeHTML(mom.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>${icon('heart')} 妈妈 · 琦王花生的坚果柜台</figcaption>
        </figure>
      </div>
      <div class="family-grid">
        ${['dad', 'grandma', 'grandpa'].map((id) => familyMember(grownupById(id))).join('')}
      </div>
    </section>
  `;
};

const teacherSection = () => {
  const mi = grownupById('teacher-mi');
  const natasha = grownupById('teacher-natasha');
  return `
    <section class="section teacher-feature duo-feature" id="teachers">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>教室里的大人</p>
        <h2>一位老朋友，一位新老师</h2>
        <p>米老师的马尾辫还在。新来的娜塔莎老师会唱 Hello，会把颜色卡片藏在口袋里，也会和小朋友一起坐在地板上。</p>
      </div>
      <div class="duo-grid">
        <article class="duo-card" style="--duo-color:${mi.color};--duo-soft:${mi.soft}">
          <figure><img src="${asset(mi.image)}" alt="${escapeHTML(mi.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${mi.color};--tag-soft:${mi.soft}">中一班班主任</span>
            <h3>米老师</h3>
            <p>${escapeHTML(mi.description)}</p>
            <a class="text-link" href="#/characters#teacher-mi">看看米老师 ${icon('arrowRight')}</a>
          </div>
        </article>
        <article class="duo-card" style="--duo-color:${natasha.color};--duo-soft:${natasha.soft}">
          <figure><img src="${asset(natasha.image)}" alt="${escapeHTML(natasha.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${natasha.color};--tag-soft:${natasha.soft}">本学期新来的外教</span>
            <h3>娜塔莎老师</h3>
            <p>${escapeHTML(natasha.description)}</p>
            <a class="text-link" href="#/stories/5">读《娜塔莎老师说 Hello》 ${icon('arrowRight')}</a>
          </div>
        </article>
      </div>
    </section>
  `;
};

const classmateIds = ['weijiayue', 'liwenyun', 'fangjiatong', 'du-yifei', 'yangyilu', 'zhangshenpu'];

const characterCard = (friend) => `
  <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
    <div class="character-card__image">
      <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
      <span class="character-card__badge">${friend.badge}</span>
    </div>
    <div class="character-card__body">
      <h3>${friend.name}<small>${friend.age}</small></h3>
      <p>${escapeHTML(friend.tagline)}</p>
      <span class="character-card__more">${icon('arrowRight')}</span>
    </div>
  </a>
`;

const classmatesSection = () => `
  <section class="section characters-preview" id="classmates">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>我的同学们</p>
        <h2>有人搬去了无锡，有人刚坐进这间教室</h2>
        <p>不一样的朋友，让中一班的日子变得长一点，也变得好玩一点。</p>
      </div>
      <a class="text-link" href="#/characters">看看所有人的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--three">
      ${classmateIds.map((id) => characterCard(friendById(id))).join('')}
    </div>
    <p class="classmates-note">${icon('heart')} 魏佳悦的座位空了出来，但她在无锡，仍然是我们班的一部分。</p>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>中班上学期，分成五段小路</h2>
      <p>从秋天的开学，到冬天的新年。每一段都有自己的天气、问题和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const featuredIds = [2, 10, 29];

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>35 篇小日记</p>
        <h2>从秋天开学，到除夕的烟花</h2>
        <p>从第一声“我上中班啦”，到新年视频里的一句“朋友还在”。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="35 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从“我上中班啦”开始</strong>
        <p>可以顺着读，也可以随手翻开一页。读过的故事会被悄悄记住。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>编辑挑出的三篇</h3>
        <span>分别关于告别、第一次站稳，和一次远行</span>
      </div>
      <div class="story-grid story-grid--three">
        ${featuredIds.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const wuxiFeature = () => `
  <section class="section special-feature wuxi-feature" id="wuxi">
    <div class="special-feature__banner">
      <img src="${asset('images/chapters/chapter-5.webp')}" alt="${escapeHTML(chapters[4].alt)}" width="1536" height="1024" loading="lazy" />
      <div class="special-feature__banner-text">
        <span class="special-feature__badge">${icon('sun')} 第五章 · 第 29—35 篇</span>
        <h2>去无锡找魏佳悦</h2>
        <p>一月的一个周末，我们坐高铁去无锡。惠山古镇的路是青石头的，白墙，黑瓦，小河从桥下慢慢过去。我们在桥上画了一张画，约好每个月再画一张。</p>
      </div>
    </div>
    <div class="special-feature__body">
      <div class="special-feature__copy">
        <p class="eyebrow"><span class="eyebrow__line"></span>一次真正的重逢</p>
        <h3>朋友搬走了，友情没有搬走</h3>
        <p>魏佳悦一家因为爸爸工作地点变动搬去了无锡。这不是一场告别就结束的故事：她们寄画、视频、坐上高铁见面，又在苏州一起吃了一顿饭。重逢的时候，佳悦把一只惠山泥人“大阿福”塞到佳宜手里，说：“这个给你，看见它就想起我。”</p>
        <div class="special-feature__actions">
          <a class="button button--primary" href="#/wuxi">走进无锡之旅 ${icon('arrowRight')}</a>
          <a class="text-link" href="#/stories/29">先读第 29 篇 ${icon('book')}</a>
        </div>
      </div>
      <ol class="special-steps">
        ${[29, 30, 31, 32, 33]
          .map((id) => getStoryById(id))
          .map(
            (story) => `<li>
              <a href="#/stories/${story.id}">
                <span>${String(story.id).padStart(2, '0')}</span>
                <strong>${escapeHTML(story.title)}</strong>
                <small>${escapeHTML(story.summary.slice(0, 26))}…</small>
              </a>
            </li>`
          )
          .join('')}
      </ol>
    </div>
    <p class="special-safety">${icon('leaf')} 高铁、古镇和石桥边，佳宜一直牵着大人的手。故事里的远行，都有大人陪着。</p>
  </section>
`;

const mallSkatingFeature = () => `
  <section class="section mall-feature" id="mall">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>妈妈的新工作 · 我的新轮滑鞋</p>
      <h2>万达商场的三楼，有坚果香，也有一圈冰凉的轮子</h2>
      <p>妈妈在琦王花生的柜台后面称坚果，我在商场的轮滑场地里学站稳。这是中班上学期最常出现的两个地方。</p>
    </div>
    <div class="mall-feature__grid">
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset('images/scenes/mall-nuts.webp')}" alt="商场三楼的坚果柜台：玻璃柜里分格装着核桃、腰果和开心果，妈妈穿深红色工作围裙在称重，佳宜趴在柜台边看" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('heart')} 妈妈上班啦</span>
          <h3>坚果柜台里的香味</h3>
          <p>妈妈穿上深红色的围裙，胸前别着工作牌。她称重、装袋、封口，一边做一边和顾客说话。忙完的时候，她坐在柜台后面的小凳子上捶捶腿，再抬头问我：“今天滑得怎么样？”</p>
          <a class="text-link" href="#/stories/9">读《坚果柜台里的香味》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="mall-card">
        <figure class="mall-card__image">
          <img src="${asset('images/scenes/skating.webp')}" alt="商场轮滑场地：佳宜戴着头盔和护具，弯着膝盖小心站立，妈妈在护栏外看着她，场边有其他练轮滑的小朋友" width="1024" height="768" loading="lazy" />
        </figure>
        <div class="mall-card__body">
          <span class="mall-card__label">${icon('star')} 我的轮滑课</span>
          <h3>从两块“积木”，到站稳三秒钟</h3>
          <p>第一次穿上轮滑鞋，我的脚像两块不听使唤的积木。第二次，我扶着栏杆站起来了。第五次，教练在我手背上贴了一颗小星星。摔倒是会疼的，但站起来以后，风从耳边过去，很好玩。</p>
          <a class="text-link" href="#/stories/10">读《我的第一节轮滑课》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
    <div class="mall-feature__note">
      <span>${icon('leaf')} 轮滑安全小提醒</span>
      <p>头盔、护膝、护腕一样都不能少；先学站稳和摔倒，再学滑快；商场里人多，要跟紧大人，不自己乱跑。站不稳的时候，可以扶栏杆，也可以请教练帮忙。</p>
    </div>
    <p class="mall-feature__disclaimer">琦王花生是妈妈工作的店铺名称，万达商场是故事发生的真实地点。本站只是记录生活，不包含任何商业推广。</p>
  </section>
`;

const grandpaFeature = () => {
  const grandpa = grownupById('grandpa');
  return `
    <section class="section grandpa-feature" id="grandpa">
      <div class="grandpa-feature__grid">
        <figure class="grandpa-feature__visual">
          <img src="${asset('images/scenes/fishing.webp')}" alt="深秋的公园湖边，爷爷坐在绿色小马扎上握着旧鱼竿，佳宜戴着黄色毛线帽坐在旁边，脚边放着小鱼桶，银杏叶落在水面上" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('leaf')} 爷爷的旧鱼竿和绿色小马扎</figcaption>
        </figure>
        <div class="grandpa-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>爷爷的快乐时光</p>
          <h2>公园里的老队长</h2>
          <p>爷爷戴一顶旧鸭舌帽，拎着绿色的小马扎，说自己是公园里的“老队长”。钓鱼前，他把鱼竿一节一节检查一遍，叫“出发前点名”；把鱼饵叫作“小鱼的点心”。一条鱼也没钓到的时候，他就说鱼儿今天在开会。</p>
          <p>我们还在公园里捡金色叶子，把叶子夹进书里寄给无锡的魏佳悦；也在下午的阳光里比影子，看谁的影子先跑到湖边。爷爷教会我的，不只是怎么握鱼竿，还有等的时候可以安安静静，也可以笑出声。</p>
          <div class="grandpa-feature__facts">
            <div><span>爷爷的装备</span><p>旧鸭舌帽 · 旧鱼竿 · 绿色小马扎</p></div>
            <div><span>我们的约定</span><p>钓到小鱼，看一看，再放回去</p></div>
          </div>
          <a class="text-link" href="#/chapters/3">走进第 3 章 ${icon('arrowRight')}</a>
        </div>
      </div>
      <p class="special-safety">${icon('leaf')} 水边一定要有大人陪着。鱼钩很尖，小朋友只看不碰；坐在马扎上要坐稳，不往水边探身子。</p>
    </section>
  `;
};

const cultureFeature = () => {
  const items = [
    {
      image: 'images/scenes/porcelain.webp',
      alt: '冬天的窗边，奶奶的白瓷盘上画着蓝色的花，佳宜趴在桌边看盘子上的花纹',
      kicker: '青花瓷',
      title: '白瓷盘上的蓝色花朵',
      text: '奶奶有一只白瓷盘，蓝色的花朵像在水里飘。后来，米老师带我们在纸盘上画青花瓷。',
      href: '#/stories/22'
    },
    {
      image: 'images/scenes/tie-dye.webp',
      alt: '教室里，孩子们把白布用皮筋扎起来，放进蓝色的染料里，桌上铺着旧报纸，米老师在旁边帮忙',
      kicker: '扎染',
      title: '一块布变成了彩虹',
      text: '把布折一折、扎一扎、染一染。打开的时候，谁也猜不到里面藏着什么颜色。',
      href: '#/stories/24'
    },
    {
      image: 'images/scenes/tanghulu.webp',
      alt: '冬天的教室门口，老师傅在桌上制作糖葫芦，孩子们隔着一小段距离看，红红的山楂串摆在盘子里',
      kicker: '糖葫芦',
      title: '教室里飘出了甜香味',
      text: '糖在锅里冒小泡的时候，小朋友都退后一步。红色的山楂串亮晶晶的，像一串小灯笼。',
      href: '#/stories/26'
    }
  ];
  return `
    <section class="section culture-feature" id="culture">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>传统文化小专题</p>
          <h2>蓝白、花布和甜甜的糖葫芦</h2>
          <p>这个冬天，中一班的教室里有三种颜色：瓷盘上的蓝、扎染布上的彩虹，还有糖葫芦的红。</p>
        </div>
        <a class="text-link" href="#/culture">打开传统文化专题 ${icon('arrowRight')}</a>
      </div>
      <div class="culture-grid">
        ${items
          .map(
            (item) => `<a class="culture-card" href="${item.href}">
              <figure><img src="${asset(item.image)}" alt="${escapeHTML(item.alt)}" width="1024" height="768" loading="lazy" /></figure>
              <div>
                <span>${item.kicker}</span>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </div>
            </a>`
          )
          .join('')}
      </div>
      <p class="special-safety">${icon('sun')} 热糖浆由大人来熬、来蘸。小朋友只看、只吃，不靠近锅边，也不自己拿竹签跑动。</p>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2023-09-01', title: '我上中班啦', text: '教室搬到二楼，柜子高了一点点。', href: '#/stories/1' },
    { date: '2023-09-06', title: '魏佳悦要去无锡了', text: '她要搬走了，我们给她做一张纪念卡。', href: '#/stories/2' },
    { date: '2023-09-24', title: '妈妈去万达上班', text: '深红色的围裙，别着工作牌，站在坚果柜台后面。', href: '#/stories/8' },
    { date: '2023-10-21', title: '我的第一节轮滑课', text: '脚像两块不听使唤的积木。', href: '#/stories/10' },
    { date: '2023-11-15', title: '放学后的钓鱼约定', text: '爷爷说，钓到小鱼，看一看，再放回去。', href: '#/stories/15' },
    { date: '2023-12-18', title: '一块布变成了彩虹', text: '扎染打开的时候，大家都“哇”了一声。', href: '#/stories/24' },
    { date: '2024-01-13', title: '坐上高铁去无锡', text: '惠山古镇的青石路，白墙，黑瓦，还有等我的佳悦。', href: '#/stories/29' },
    { date: '2024-01-23', title: '幼儿园里的春节', text: '窗花、饺子、红灯笼，还有一条自己的小龙。', href: '#/stories/34' },
    { date: '2024-02-09', title: '新年到了，朋友还在', text: '除夕的视频电话里，我们画着同一片烟花。', href: '#/stories/35' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>这个学期的时间线</p>
        <h2>从“我上中班啦”，到“新年到了，朋友还在”</h2>
        <p>一个四岁多的小孩，走过一个秋天和一个冬天。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#C9685E' : index > 5 ? '#5C7FA3' : '#B98A3E'}">
            <span class="timeline__dot">${String(index + 1).padStart(2, '0')}</span>
            <div class="timeline__content">
              <span class="timeline__date">${formatDate(item.date)}</span>
              <h3><a href="${item.href}">${item.title}</a></h3>
              <p>${item.text}</p>
            </div>
          </li>
        `
          )
          .join('')}
      </ol>
    </section>
  `;
};

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会想妈妈，会舍不得搬走的朋友，会在轮滑场上摔疼了想哭，也会在陌生人面前先往后退半步。故事不急着讲道理，只把一个四岁小孩的一天认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、中一班、于佳宜和她的朋友们，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从四岁小孩的小事出发</h3>
        <p>朋友的座位空了、妈妈下班晚了、轮滑鞋站不稳。成长很少惊天动地，它更多藏在一个下午、一句“你可以先当护士”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，六百三十个小故事</strong>
        <p>目前完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）和 K2-S1（中班上学期）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

const lifeGallery = () => {
  const scenes = [
    { src: 'images/scenes/classroom.webp', label: '中一班的教室', note: '在二楼，窗台上摆着一排小植物' },
    { src: 'images/scenes/mall-nuts.webp', label: '万达三楼', note: '坚果柜台的香味，和轮滑场的风' },
    { src: 'images/scenes/autumn-park.webp', label: '秋天的公园', note: '金色叶子、长椅和慢慢落下来的阳光' },
    { src: 'images/scenes/wuxi-old-town.webp', label: '惠山古镇', note: '青石路、白墙黑瓦和一座小石桥' },
    { src: 'images/scenes/spring-festival.webp', label: '春节的教室', note: '窗花、灯笼和一条纸做的小龙' },
    { src: 'images/decorations/home.webp', label: '家里的书桌', note: '爸爸的电脑、妈妈的清单和我的画本' }
  ];
  return `
    <section class="section life-gallery" id="places">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
        <h2>一个四岁小孩的世界，其实很小也很满</h2>
        <p>一间教室、一个坚果柜台、一段放学的路、一片湖边的草地，还有一座冬天里的古镇。</p>
      </div>
      <div class="scene-gallery">
        ${scenes
          .map(
            (scene) => `<figure class="scene-card">
              <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
              <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
            </figure>`
          )
          .join('')}
      </div>
    </section>
  `;
};

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${semesterIntro()}
        ${joyeIntro()}
        ${familySection()}
        ${teacherSection()}
        ${classmatesSection()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${wuxiFeature()}
        ${mallSkatingFeature()}
        ${grandpaFeature()}
        ${cultureFeature()}
        ${entryTimeline()}
        ${philosophy()}
        ${lifeGallery()}
      </div>
    </div>
  `
};
