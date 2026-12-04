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
      "「パパはK-1（格闘技）見とるんやな。」": "“Dad was watching K-1 (martial arts), you know.”",
      "「この人たちも痛いんやで。ママも痛いけど頑張ろうと思って、頑張れ頑張れ、この痛みなんとか耐え抜くぞ」": "“These fighters are in pain too. I was in pain too, but I kept telling myself: keep going, keep going — get through this pain somehow.”",
      "母親の語り": "My mother’s narrative",

      "毎日往復3時間、満員電車で通う。人々が決まった時刻に同じ箱へ詰め込まれ、都心へ運ばれる光景はどこか奇妙だ。その絶え間ない往復は、都市という大きな身体の代謝のように見える。": "Every day, I commute for three hours round trip on crowded trains. There is something strange about the sight of people being packed into the same boxes at fixed times and carried into the city centre. This ceaseless back-and-forth resembles the metabolism of a vast body called the city.",
      "だが人身事故で電車が止まると、一人の死より遅延への苛立ちが先に立ち、亡くなった人さえ流れを妨げる異物として排除しようとする言葉が現れる。その反応は、都市という身体の免疫にも似ている。": "Yet when a train stops because of an incident involving a person, irritation at the delay takes precedence over a person’s death. Words emerge that seek to exclude even the deceased as a foreign body obstructing the flow. This response resembles the immune system of the city as a body.",
      "一方、人間の身体にも細菌が棲み、匂いを生み出している。本作では、人体のさまざまな部位に由来する細菌を培養し、その匂いを噴出させ続ける。": "Meanwhile, bacteria inhabit the human body and produce odours. In this work, bacteria originating from various parts of the human body are cultured, and their odours are continually emitted.",
      "都市を巡る人間と、身体に棲む細菌。大小二つの生命活動を重ね合わせる。": "People circulating through the city, and bacteria inhabiting the body. The work brings together these two forms of life activity at different scales.",
      "都市の代謝": "Urban Metabolism",
      "人間・情報・匂いが都市を巡る。": "People, information and scents circulate through the city.",
      "都市をひとつの身体として捉える。": "Considering the city as a body.",
      "人間にとっての都市と、微生物にとっての人間の身体を重ね合わせる。人間も微生物も、より大きな環境の一部として存在している。": "The city in relation to humans is juxtaposed with the human body in relation to microbes. Both humans and microbes exist as parts of larger environments.",
      "都市の中を人間・情報・匂いが循環する様子を「代謝」と捉える。一方、人身事故などで電車の運行が止まると、SNS上で個人を排除するような反応が現れる。こうした都市の秩序を維持する働きを「免疫」に重ね合わせた。代謝と免疫は、都市の働きを捉えるための作品上の比喩である。": "The work considers the circulation of people, information and scents as metabolism. When train services stop following an accident involving a person, reactions on social media can treat that individual as something to exclude. This maintenance of urban order is likened to immunity. Metabolism and immunity are artistic metaphors for how the city functions.",
      "東京と深圳｜都市の中の身体": "Tokyo and Shenzhen | Bodies in the city",
      "東京で往復3時間の通学をするなかで、満員電車の匂いや身体の密集に関心を持った。深圳での滞在中にも、スマートフォンを見つめる乗客や都市の管理のあり方を観察した。": "A three-hour round-trip commute in Tokyo drew my attention to the smells and crowding of commuter trains. During my stay in Shenzhen, I also observed passengers looking at smartphones and the ways the city is regulated.",
      "深圳の地下鉄車内": "Inside the Shenzhen metro",
      "実際の通学経路を模型にする": "Modelling my commuting route",
      "南町田グランベリーパーク駅から曙橋駅までの通学経路を模型化した。列車模型と人形を用いて、都市を移動する人間の流れを表現した。": "I modelled my commuting route from Minami-machida Grandberry Park to Akebonobashi. A model train and figures represent the movement of people through the city.",
      "列車模型": "Model train",
      "通学経路": "Commuting route",
      "模型内の駅と経路": "Stations and route in the model",
      "都市の秩序とSNS": "Urban order and social media",
      "人身事故による運行停止をめぐるSNS上の言葉を、小型ディスプレイに表示した。都市の規則的な流れが途切れたとき、個人が異物のように扱われる状況を表現している。": "Small displays present social-media responses to service disruptions caused by accidents involving people. The work explores how individuals may be treated as foreign bodies when the regular flow of the city is interrupted.",
      "SNSの言葉を表示するディスプレイ": "Display showing social-media responses",
      "微生物と匂いのリサーチ": "Research on microbes and scents",
      "中国科学院深圳先進技術研究院のLay Dai研究室と、体臭に関わる微生物や香りの成分についてリサーチを行った。提供された香りの成分を作品に取り入れ、人体に由来する匂いも都市を循環することに着目した。": "I conducted research with the Lay Dai Laboratory at the Shenzhen Institutes of Advanced Technology, Chinese Academy of Sciences, on microbes and compounds associated with body odour. Scent compounds provided by the laboratory were incorporated into the work, drawing attention to the circulation of human-derived odours through the city.",
      "Lay Dai研究室との打ち合わせ": "Meeting with the Lay Dai Laboratory",
      "体臭由来の香りの標本": "Samples of body-odour-related scents",
      "展示風景": "Installation view",
      "展示した香りの標本": "Scent samples on display",
      "2026年11月18日–12月20日、Up & Coming（東京・神宮前）の「彼らのまなざし、その先の私たち」に出品。実際の通学経路を再構成した模型に、人間・情報・匂いの循環を重ねた。": "Presented at Up & Coming in Jingumae, Tokyo, from 18 November to 20 December 2026. The installation layers the circulation of people, information and scents onto a model of my commuting route.",
      "リサーチ協力：中国科学院深圳先進技術研究院 Lay Dai研究室": "Research collaboration: Lay Dai Laboratory, Shenzhen Institutes of Advanced Technology, Chinese Academy of Sciences",
      "展示風景｜Up & Coming, Tokyo, 2026": "Installation view | Up & Coming, Tokyo, 2026",
      "展示構成｜顕微鏡映像、バックライトフィルム、台本の位置関係": "Installation layout | Monitor, backlit film and performance score",

      "人間の誕生を、人間ではない存在が演じることはできるだろうか。": "Can a nonhuman entity perform the story of a human birth?",
      "母親から自身の出生時の話を聞き取り、光に応答して変形・移動するDNA液滴を演者とした演劇映像を制作した。": "Drawing on my mother’s account of my birth, I created a theatrical film in which light-responsive DNA droplets perform through deformation and movement.",
      "生命と非生命の境界にあるような存在に演じる役割を委ねることで、「生まれる」という出来事を人間の外側から捉えることを試みている。": "By entrusting the role of performer to entities at the boundary of living and nonliving matter, the work approaches birth from outside the human perspective.",
      "2026年11月18日–12月20日、Up & Coming（東京・神宮前）で開催された「彼らのまなざし、その先の私たち」に出品。顕微鏡映像、演劇の12場面を印刷したバックライトフィルム、DNA液滴のための台本によって展示空間を構成した。": "Presented in the group exhibition at Up & Coming, Jingumae, Tokyo, 18 November–20 December 2026. The installation brings together microscope footage, twelve scenes printed on backlit film, and the score for the DNA droplets.",
      "DNAナノ構造体が集合してできる液滴。光の波長を切り替えると、DNAの結合・解離が変化する。局所的な光照射によって、変形や方向性のある移動が生じる。": "These droplets form through the assembly of DNA nanostructures. Switching the wavelength of light changes DNA association and dissociation. Local illumination can produce deformation and directional motion.",
      "母親の語りを、DNA液滴のための台本へと翻訳した。楽譜の記譜法を参考に、光を当てる位置・形・波長・時間・反復回数を記号として記した。": "I translated my mother’s narrative into a score for DNA droplets. Drawing on musical notation, I encoded the location, shape, wavelength and duration of illumination, as well as repetitions.",
      "台本に沿って顕微鏡下で光を照射し、液滴の振る舞いを撮影した。": "Following the score, I illuminated the droplets under a microscope and filmed their behavior.",
      "出産時、陣痛に耐える母親は、テレビで格闘技の選手が痛みに耐える姿に自分を重ねていた。": "During labor, my mother identified with the fighters enduring pain in a martial arts match on television.",
      "画面に映る2つのDNA液滴を選手の拳に見立て、互いの拳がぶつかり合う場面を表現した。紫外線と可視光を三角形の形で照射し、液滴を交互に変形させる。": "Two DNA droplets on screen stand in for the fighters’ fists. Triangular patterns of ultraviolet and visible light deform the droplets in turn, evoking the collision of fists.",
      "紫の三角形＝紫外線（UV）、黄色の三角形＝可視光（VIS）。照射範囲は模式的な表示である。": "Purple triangles: ultraviolet (UV); yellow triangles: visible light (VIS). The illumination overlay is schematic.",
      "制作協力：東京科学大学 総合研究院 化学生命科学研究所 瀧ノ上研究室": "Scientific and technical collaboration: Takinoue Laboratory, Laboratory for Chemistry and Life Science, Institute of Integrated Research, Institute of Science Tokyo.",
      "制作協力・技術指導：鵜殿寛岳（瀧ノ上研究室 特任助教）": "Scientific and technical guidance: Hirotake Udono, Specially Appointed Assistant Professor, Takinoue Laboratory.",
      "展示風景｜Up & Coming（2026）": "Installation view | Up & Coming (2026)",
      "展示風景（2026）": "Installation view (2026)",
      "演劇映像の一場面": "Scene from the theatrical film",
      "非人間が、人間の誕生を演じる。": "A nonhuman performance of human birth.",
      "光の波長で動くDNA液滴": "DNA droplets moved by light",
      "光の波長の切り替えで変形・移動するDNA液滴": "Deformation and motion of DNA droplets under switching illumination",
      "DNA液滴のための台本をつくる": "A score for DNA droplets",
      "作者による演劇スクリプト（Section A–H）": "The artist’s performance score (Sections A–H)",
      "拳がぶつかる場面を、DNA液滴で演じる": "DNA droplets perform a collision of fists",
      "演劇映像の全編を見る（YouTube）": "Watch the full film (YouTube)",
      "Section C｜出産中のK-1（22秒）": "Section C | K-1 during childbirth (22 seconds)",
      "図をクリックすると拡大できます。": "Click the figure to enlarge. The original score and diagram are in Japanese.",
      "展示": "Exhibition",
      "制作協力": "Credits",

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
      "「パパはK-1（格闘技）見とるんやな。」": "“爸爸在看K-1（格斗比赛），你知道吧。”",
      "「この人たちも痛いんやで。ママも痛いけど頑張ろうと思って、頑張れ頑張れ、この痛みなんとか耐え抜くぞ」": "“这些人也很痛啊。妈妈也很痛，但一直对自己说：加油、加油，一定要想办法挺过这种疼痛。”",
      "母親の語り": "母亲的讲述",

      "毎日往復3時間、満員電車で通う。人々が決まった時刻に同じ箱へ詰め込まれ、都心へ運ばれる光景はどこか奇妙だ。その絶え間ない往復は、都市という大きな身体の代謝のように見える。": "每天往返三小时，乘坐拥挤的列车通学。人们在固定的时间被挤进同一个箱子，运往市中心，这一景象有些奇异。这种无休止的往返，仿佛是城市这一庞大身体的代谢。",
      "だが人身事故で電車が止まると、一人の死より遅延への苛立ちが先に立ち、亡くなった人さえ流れを妨げる異物として排除しようとする言葉が現れる。その反応は、都市という身体の免疫にも似ている。": "然而，当列车因人员事故而停运时，人们对延误的烦躁往往先于对一条生命逝去的关注，甚至出现将死者视为阻碍流动的异物、试图将其排除的言论。这种反应也像是城市这一身体的免疫机制。",
      "一方、人間の身体にも細菌が棲み、匂いを生み出している。本作では、人体のさまざまな部位に由来する細菌を培養し、その匂いを噴出させ続ける。": "另一方面，人体内也栖居着细菌，并产生气味。在本作品中，对源自人体不同部位的细菌进行培养，并持续释放其气味。",
      "都市を巡る人間と、身体に棲む細菌。大小二つの生命活動を重ね合わせる。": "在城市中循环的人，与栖居在人体中的细菌。作品将大小两个尺度的生命活动重叠在一起。",
      "都市の代謝": "城市的代谢",
      "人間・情報・匂いが都市を巡る。": "人、信息与气味在城市中循环。",
      "都市をひとつの身体として捉える。": "将城市视为一个身体。",
      "人間にとっての都市と、微生物にとっての人間の身体を重ね合わせる。人間も微生物も、より大きな環境の一部として存在している。": "将人所处的城市与微生物所处的人体并置。人和微生物都作为更大环境的一部分而存在。",
      "都市の中を人間・情報・匂いが循環する様子を「代謝」と捉える。一方、人身事故などで電車の運行が止まると、SNS上で個人を排除するような反応が現れる。こうした都市の秩序を維持する働きを「免疫」に重ね合わせた。代謝と免疫は、都市の働きを捉えるための作品上の比喩である。": "作品将人、信息与气味的循环理解为“代谢”。而当涉及人员的事故使列车停运时，社交媒体上会出现排斥个体的反应。作品将维持城市秩序的作用与“免疫”相联系。代谢与免疫在此是理解城市运作的艺术隐喻。",
      "東京と深圳｜都市の中の身体": "东京与深圳｜城市中的身体",
      "東京で往復3時間の通学をするなかで、満員電車の匂いや身体の密集に関心を持った。深圳での滞在中にも、スマートフォンを見つめる乗客や都市の管理のあり方を観察した。": "在东京每天往返三小时的通学过程中，我开始关注拥挤列车中的气味和身体的密集。在深圳停留期间，我也观察了注视手机的乘客与城市管理的方式。",
      "深圳の地下鉄車内": "深圳地铁车厢",
      "実際の通学経路を模型にする": "将实际通学路线模型化",
      "南町田グランベリーパーク駅から曙橋駅までの通学経路を模型化した。列車模型と人形を用いて、都市を移動する人間の流れを表現した。": "将从南町田Grandberry Park站到曙桥站的通学路线制作成模型。通过列车模型与人形表现城市中的人流。",
      "列車模型": "列车模型",
      "通学経路": "通学路线",
      "模型内の駅と経路": "模型中的车站与路线",
      "都市の秩序とSNS": "城市秩序与社交媒体",
      "人身事故による運行停止をめぐるSNS上の言葉を、小型ディスプレイに表示した。都市の規則的な流れが途切れたとき、個人が異物のように扱われる状況を表現している。": "小型显示屏呈现有关人员事故导致停运的社交媒体言论。作品表现当城市规律性的流动被打断时，个体可能被视为异物的情形。",
      "SNSの言葉を表示するディスプレイ": "显示社交媒体言论的屏幕",
      "微生物と匂いのリサーチ": "微生物与气味研究",
      "中国科学院深圳先進技術研究院のLay Dai研究室と、体臭に関わる微生物や香りの成分についてリサーチを行った。提供された香りの成分を作品に取り入れ、人体に由来する匂いも都市を循環することに着目した。": "与中国科学院深圳先进技术研究院Lay Dai实验室开展有关体味相关微生物与气味成分的研究。将实验室提供的气味成分纳入作品，关注人体来源的气味也在城市中循环。",
      "Lay Dai研究室との打ち合わせ": "与Lay Dai实验室的讨论",
      "体臭由来の香りの標本": "体味相关气味样本",
      "展示風景": "展览现场",
      "展示した香りの標本": "展出的气味样本",
      "2026年11月18日–12月20日、Up & Coming（東京・神宮前）の「彼らのまなざし、その先の私たち」に出品。実際の通学経路を再構成した模型に、人間・情報・匂いの循環を重ねた。": "2026年11月18日至12月20日于东京神宫前Up & Coming展出。作品在重新构建的通学路线模型上叠加人、信息与气味的循环。",
      "リサーチ協力：中国科学院深圳先進技術研究院 Lay Dai研究室": "研究协力：中国科学院深圳先进技术研究院 Lay Dai实验室",
      "展示風景｜Up & Coming, Tokyo, 2026": "展览现场｜Up & Coming, Tokyo, 2026",
      "展示構成｜顕微鏡映像、バックライトフィルム、台本の位置関係": "展览构成｜显示器、背光胶片与剧本的位置关系",

      "人間の誕生を、人間ではない存在が演じることはできるだろうか。": "非人类存在能否演绎人类的诞生？",
      "母親から自身の出生時の話を聞き取り、光に応答して変形・移動するDNA液滴を演者とした演劇映像を制作した。": "我以母亲讲述的自己的出生经历为基础，创作了一部以可响应光线、发生变形与移动的DNA液滴为演员的戏剧影像。",
      "生命と非生命の境界にあるような存在に演じる役割を委ねることで、「生まれる」という出来事を人間の外側から捉えることを試みている。": "通过将表演的角色交给处于生命与非生命边界的存在，作品尝试从人类之外重新理解“诞生”。",
      "2026年11月18日–12月20日、Up & Coming（東京・神宮前）で開催された「彼らのまなざし、その先の私たち」に出品。顕微鏡映像、演劇の12場面を印刷したバックライトフィルム、DNA液滴のための台本によって展示空間を構成した。": "作品于2026年11月18日至12月20日在东京神宫前的 Up & Coming 群展中展出。展览由显微镜影像、印有十二个戏剧场景的背光胶片及DNA液滴的剧本构成。",
      "DNAナノ構造体が集合してできる液滴。光の波長を切り替えると、DNAの結合・解離が変化する。局所的な光照射によって、変形や方向性のある移動が生じる。": "这些液滴由DNA纳米结构聚集形成。切换光的波长会改变DNA的结合与解离；局部照射可引起变形及定向运动。",
      "母親の語りを、DNA液滴のための台本へと翻訳した。楽譜の記譜法を参考に、光を当てる位置・形・波長・時間・反復回数を記号として記した。": "我将母亲的叙述转译为DNA液滴的剧本，借鉴乐谱记谱法，以符号记录照射的位置、形状、波长、时长及重复次数。",
      "台本に沿って顕微鏡下で光を照射し、液滴の振る舞いを撮影した。": "依据剧本，在显微镜下进行光照射并拍摄液滴的行为。",
      "出産時、陣痛に耐える母親は、テレビで格闘技の選手が痛みに耐える姿に自分を重ねていた。": "分娩时，母亲忍受阵痛，将自己与电视中忍受疼痛的格斗选手联系起来。",
      "画面に映る2つのDNA液滴を選手の拳に見立て、互いの拳がぶつかり合う場面を表現した。紫外線と可視光を三角形の形で照射し、液滴を交互に変形させる。": "画面中的两个DNA液滴代表格斗选手的拳头。通过三角形的紫外光与可见光照射，使液滴交替变形，呈现双拳碰撞的场面。",
      "紫の三角形＝紫外線（UV）、黄色の三角形＝可視光（VIS）。照射範囲は模式的な表示である。": "紫色三角形：紫外光（UV）；黄色三角形：可见光（VIS）。照射范围为示意。",
      "制作協力：東京科学大学 総合研究院 化学生命科学研究所 瀧ノ上研究室": "制作协作：东京科学大学综合研究院化学生命科学研究所瀧ノ上研究室。",
      "制作協力・技術指導：鵜殿寛岳（瀧ノ上研究室 特任助教）": "制作协作及技术指导：鵜殿寛岳（瀧ノ上研究室特任助教）。",
      "展示風景｜Up & Coming（2026）": "展览现场｜Up & Coming（2026）",
      "展示風景（2026）": "展览现场（2026）",
      "演劇映像の一場面": "戏剧影像片段",
      "非人間が、人間の誕生を演じる。": "由非人类演绎人类的诞生。",
      "光の波長で動くDNA液滴": "由光的波长驱动的DNA液滴",
      "光の波長の切り替えで変形・移動するDNA液滴": "切换光照波长时DNA液滴的变形与移动",
      "DNA液滴のための台本をつくる": "为DNA液滴创作剧本",
      "作者による演劇スクリプト（Section A–H）": "作者创作的演出剧本（Section A–H）",
      "拳がぶつかる場面を、DNA液滴で演じる": "由DNA液滴演绎双拳碰撞",
      "演劇映像の全編を見る（YouTube）": "观看完整演出影像（YouTube）",
      "Section C｜出産中のK-1（22秒）": "Section C｜分娩中的K-1（22秒）",
      "図をクリックすると拡大できます。": "点击图示可放大。原始乐谱及图示为日文。",
      "展示": "展览",
      "制作協力": "鸣谢",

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
  const translatable = [...document.querySelectorAll('p,h1,h2,h3,li,span,a,figcaption')].filter(el => !el.closest('.language-switcher'));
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
