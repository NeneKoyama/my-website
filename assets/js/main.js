document.documentElement.classList.add('js');

// Featured showcase: one large image. Auto-rotates, and mouse hover/tap selects a work.
document.querySelectorAll('[data-featured-showcase]').forEach((showcase) => {
  const slides = [...showcase.querySelectorAll('[data-slide]')];
  const rows = [...showcase.querySelectorAll('[data-featured-index]')];
  if (!slides.length || !rows.length) return;

  let active = 0;
  let timer = null;
  const interval = 3600;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const show = (index) => {
    active = ((index % slides.length) + slides.length) % slides.length;
    showcase.dataset.active = String(active);

    slides.forEach((slide, i) => {
      const selected = i === active;
      slide.classList.toggle('is-active', selected);
      slide.setAttribute('aria-hidden', selected ? 'false' : 'true');
      slide.tabIndex = selected ? 0 : -1;
    });

    rows.forEach((row, i) => {
      const selected = i === active;
      row.classList.toggle('is-active', selected);
      row.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
  };

  const stop = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
  };

  const start = () => {
    stop();
    if (reducedMotion) return;
    timer = window.setInterval(() => show(active + 1), interval);
  };

  rows.forEach((row, index) => {
    row.addEventListener('mouseenter', () => {
      stop();
      show(index);
    });
    row.addEventListener('focus', () => {
      stop();
      show(index);
    });
    row.addEventListener('click', (event) => {
      show(index);
      // Rows are links: click/tap opens the corresponding project page.
      if (row.tagName !== 'A') start();
    });
  });

  showcase.addEventListener('mouseleave', start);
  showcase.addEventListener('mouseenter', stop);
  showcase.addEventListener('focusin', stop);
  showcase.addEventListener('focusout', (event) => {
    if (!showcase.contains(event.relatedTarget)) start();
  });

  show(0);
  start();
});

// Site language: JP / EN / CH (Simplified Chinese). Persists across pages.
(() => {
  if (document.body.dataset.staticLanguage) return;
  const translations = {
    en: {
      'Works': 'Works', 'Featured Works': 'Featured Works', 'Interest Map': 'Interest Map',
      'Human / nonhuman, movement, perception, life.': 'Human / nonhuman, movement, perception, life.',
      'Selected projects': 'Selected projects', 'More works': 'More works',
      '人魚の肉': "Mermaid's Flesh", '月面ミクロ彫刻展示会「Noah’s Ark」': 'Lunar Micro-sculpture Exhibition “Noah’s Ark”',
      '一緒に暮らした生物たちが見ていたものを翻訳する。': 'Translating What the Creatures I Lived With Saw.',
      'Tokyo, Japan': 'Tokyo, Japan',
      
      '作品・研究・関心のつながりを数理的に可視化するモジュールをv2で追加予定。': 'A module that mathematically visualizes connections among works, research, and interests is planned for v2.',
      '1999年岐阜県生まれ。2025年多摩美術大学大学院美術研究科修了。現在、早稲田大学大学院博士後期課程に在籍し、美学と科学を横断する表現について研究している。': 'Born in Gifu, Japan in 1999. Completed the Graduate School of Art and Design at Tama Art University in 2025. Currently enrolled in a doctoral program at Waseda University, researching artistic expression across aesthetics and science.',
      '「人間と非人間の関係性」や「非人間から見た人間」をテーマに制作を行う。': 'Her practice explores relationships between humans and nonhumans, and ways of seeing humans from nonhuman perspectives.',
      '幼い頃から「動くもの」に惹かれ、生命と非生命の境界に関心を持ってきた。その関心から、電子工作を用いたキネティックな表現や、生きた素材を扱うバイオアートへと制作領域を広げている。': 'Drawn to “things that move” since childhood, she has long been interested in the boundary between the living and nonliving. This interest has expanded her practice from kinetic works using electronics to bioart involving living materials.',
      '［MASTER CVから後で流し込み］': '[To be populated from MASTER CV]',
      'About the Work': 'About the Work', 'Concept': 'Concept', 'Research / Process': 'Research / Process', 'Publications / References': 'Publications / References', 'Exhibitions / Credits': 'Exhibitions / Credits',
      '人間と魚の細胞を異なる培養条件のもとで育成し、神話上の存在である「人魚」の肉を細胞培養によって再現しようとする作品。': 'This work cultivates human and fish cells under different conditions in an attempt to recreate the flesh of the mythical mermaid through cell culture.',
      '展示では、人型・魚型・人魚型の三つの容器の中で細胞が培養され、展示期間中も増殖を続ける。': 'During the exhibition, cells are cultured in three vessels shaped as a human, a fish, and a mermaid, continuing to proliferate throughout the exhibition period.',
      '人間と非人間の境界、種を分ける条件、そして「人間とは何か」という問いを、細胞というスケールから扱う。': 'From the scale of the cell, the work considers the boundary between human and nonhuman, the conditions by which species are distinguished, and the question of what it means to be human.',
      '［Concept本文はここに確定稿を入れる］': '[Final Concept text to be added]',
      '［細胞種・培養条件・協力者・制作過程を追記］': '[Cell types, culture conditions, collaborators, and process to be added]',
      '［作品が掲載された論文の書誌情報・DOI・リンクを追加］': '[Bibliographic information, DOI, and links for publications featuring the work to be added]',
      '［展示歴・技術協力・クレジットを追加］': '[Exhibition history, technical collaborators, and credits to be added]'
    },
    zh: {
      'Works': '作品', 'Featured Works': '重点作品', 'Interest Map': '兴趣图谱', 'Human / nonhuman, movement, perception, life.': '人类／非人类、运动、感知、生命。',
      'Selected projects': '精选项目', 'More works': '更多作品',
      '人魚の肉': '人鱼之肉', '月面ミクロ彫刻展示会「Noah’s Ark」': '月面微型雕塑展「Noah’s Ark」',
      '一緒に暮らした生物たちが見ていたものを翻訳する。': '翻译与我共同生活的生物所看到的事物。',
      'Tokyo, Japan': '日本・东京',
      '作品・研究・関心のつながりを数理的に可視化するモジュールをv2で追加予定。': '计划在 v2 中加入一个以数学方式可视化作品、研究与兴趣之间关系的模块。',
      '1999年岐阜県生まれ。2025年多摩美術大学大学院美術研究科修了。現在、早稲田大学大学院博士後期課程に在籍し、美学と科学を横断する表現について研究している。': '1999年出生于日本岐阜县。2025年毕业于多摩美术大学大学院美术研究科。现就读于早稻田大学博士后期课程，研究跨越美学与科学的艺术表达。',
      '「人間と非人間の関係性」や「非人間から見た人間」をテーマに制作を行う。': '创作围绕“人类与非人类的关系”以及“从非人类视角观看人类”等主题展开。',
      '幼い頃から「動くもの」に惹かれ、生命と非生命の境界に関心を持ってきた。その関心から、電子工作を用いたキネティックな表現や、生きた素材を扱うバイオアートへと制作領域を広げている。': '自幼便被“会动的东西”吸引，并持续关注生命与非生命之间的边界。由此，创作从使用电子装置的动态表达，逐渐拓展至使用活体材料的生物艺术。',
      '［MASTER CVから後で流し込み］': '［之后从 MASTER CV 导入］',
      'About the Work': '作品说明', 'Concept': '概念', 'Research / Process': '研究／过程', 'Publications / References': '出版／参考文献', 'Exhibitions / Credits': '展览／鸣谢',
      '人間と魚の細胞を異なる培養条件のもとで育成し、神話上の存在である「人魚」の肉を細胞培養によって再現しようとする作品。': '作品在不同培养条件下培育人类与鱼类细胞，尝试通过细胞培养再现神话中的“人鱼之肉”。',
      '展示では、人型・魚型・人魚型の三つの容器の中で細胞が培養され、展示期間中も増殖を続ける。': '展览中，细胞分别在人形、鱼形与人鱼形的三个容器中培养，并在展期内持续增殖。',
      '人間と非人間の境界、種を分ける条件、そして「人間とは何か」という問いを、細胞というスケールから扱う。': '作品从细胞这一尺度出发，探讨人类与非人类的边界、区分物种的条件，以及“何为人类”这一问题。',
      '［Concept本文はここに確定稿を入れる］': '［此处加入 Concept 最终稿］',
      '［細胞種・培養条件・協力者・制作過程を追記］': '［补充细胞种类、培养条件、协作者与制作过程］',
      '［作品が掲載された論文の書誌情報・DOI・リンクを追加］': '［补充收录本作品的论文书目信息、DOI 与链接］',
      '［展示歴・技術協力・クレジットを追加］': '［补充展览经历、技术协力与鸣谢］'
    }
  };

  const original = new WeakMap();
  const translatable = [...document.querySelectorAll('p,h1,h2,h3,li,span,a')].filter(el => !el.closest('.language-switcher'));
  translatable.forEach(el => {
    if (el.children.length === 0) original.set(el, el.textContent.trim());
  });

  function setLanguage(lang) {
    if (!['ja','en','zh'].includes(lang)) lang = 'ja';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    translatable.forEach(el => {
      const source = original.get(el);
      if (!source) return;
      el.textContent = lang === 'ja' ? source : (translations[lang]?.[source] ?? source);
    });
    document.querySelectorAll('.lang-button').forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    try { localStorage.setItem('nene-language', lang); } catch (_) {}
  }

  document.querySelectorAll('.lang-button').forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));
  let initial = 'ja';
  try { initial = localStorage.getItem('nene-language') || 'ja'; } catch (_) {}
  setLanguage(initial);
})();

// Work detail view: IMAGE / CONCEPT.
// IMAGE is the default on the web; PDF/print exposes both views.
document.querySelectorAll('[data-work-tabs]').forEach((panels) => {
  const root = panels.closest('.work-story') || document;
  const tabs = [...root.querySelectorAll('[data-work-tab]')];
  const views = [...panels.querySelectorAll('[data-work-panel]')];
  if (!tabs.length || !views.length) return;

  const select = (name, updateHash = false) => {
    if (!views.some((v) => v.dataset.workPanel === name)) name = 'image';
    tabs.forEach((tab) => {
      const active = tab.dataset.workTab === name;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
    });
    views.forEach((view) => {
      const active = view.dataset.workPanel === name;
      view.classList.toggle('is-active', active);
      view.hidden = !active;
    });
    if (updateHash && history.replaceState) history.replaceState(null, '', '#' + name);
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => select(tab.dataset.workTab, true));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const i = tabs.indexOf(tab);
      const next = event.key === 'ArrowRight' ? (i + 1) % tabs.length : (i - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      select(tabs[next].dataset.workTab, true);
    });
  });

  const hash = location.hash.replace('#','').toLowerCase();
  select(hash === 'concept' ? 'concept' : 'image', false);
});

// At the end of the IMAGE sequence, continue directly to CONCEPT.
document.querySelectorAll('[data-jump-concept]').forEach((button) => {
  button.addEventListener('click', () => {
    const root = button.closest('.work-story');
    const conceptTab = root?.querySelector('[data-work-tab="concept"]');
    if (!conceptTab) return;
    conceptTab.click();
    root.querySelector('.work-titlebar')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });
});

// Build a compact, PDF-only two-page work portfolio from the live IMAGE / CONCEPT content.
// This clones the current DOM at print time, so future real images and the selected language stay in sync.
(() => {
  const buildPrintWorkLayout = () => {
    document.querySelectorAll('.work-story').forEach((story) => {
      story.querySelector('.print-pdf-layout')?.remove();

      const cover = story.querySelector('.work-cover-image');
      const fullImageSheets = [...story.querySelectorAll('.full-image-sheet')];
      const titlebar = story.querySelector('.work-titlebar-copy');
      const conceptCopy = story.querySelector('.concept-copy');
      const conceptMeta = story.querySelector('.concept-meta .overview-credit');
      if (!cover || !titlebar || !conceptCopy) return;

      const layout = document.createElement('div');
      layout.className = 'print-pdf-layout';
      layout.setAttribute('aria-hidden', 'true');

      const page1 = document.createElement('section');
      page1.className = 'pdf-work-page pdf-work-overview';

      const hero = document.createElement('div');
      hero.className = 'pdf-work-hero';
      hero.appendChild(cover.cloneNode(true));

      const copy = document.createElement('div');
      copy.className = 'pdf-work-concept';
      const titleClone = titlebar.cloneNode(true);
      copy.appendChild(titleClone);
      const conceptWrap = document.createElement('div');
      conceptWrap.className = 'pdf-work-concept-copy';
      conceptWrap.appendChild(conceptCopy.cloneNode(true));
      copy.appendChild(conceptWrap);
      if (conceptMeta) {
        const meta = document.createElement('div');
        meta.className = 'pdf-work-meta';
        [...conceptMeta.children].forEach((node) => meta.appendChild(node.cloneNode(true)));
        copy.appendChild(meta);
      }

      page1.append(hero, copy);
      layout.appendChild(page1);

      if (fullImageSheets.length) {
        const page2 = document.createElement('section');
        page2.className = 'pdf-work-page pdf-work-gallery';
        fullImageSheets.slice(0, 4).forEach((sheet) => {
          const item = document.createElement('figure');
          item.className = 'pdf-gallery-item';
          const image = sheet.querySelector('.full-page-image');
          if (image) {
            const imageWrap = document.createElement('div');
            imageWrap.className = 'pdf-gallery-image';
            imageWrap.appendChild(image.cloneNode(true));
            item.appendChild(imageWrap);
          }
          const caption = sheet.querySelector('.image-caption');
          const cap = document.createElement('figcaption');
          cap.className = 'pdf-gallery-caption';
          cap.textContent = caption?.textContent?.trim() || '';
          item.appendChild(cap);
          page2.appendChild(item);
        });
        layout.appendChild(page2);
      }

      story.appendChild(layout);
    });
  };

  buildPrintWorkLayout();
  window.addEventListener('beforeprint', buildPrintWorkLayout);
})();
