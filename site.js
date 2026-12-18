const params = new URLSearchParams(location.search);
const ar = params.get('lang') === 'ar';
const t = (en, arabic) => ar ? arabic : en;
const live = 'https://echo-paints.com/';
const phone = '96171300779';
const page = params.get('page') || 'home';
const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c]);
const url = (view, values = {}) => {
  const query = new URLSearchParams(view === 'home' ? {} : {page:view});
  for (const [key, value] of Object.entries(values)) if (value) query.set(key, value);
  if (ar) query.set('lang', 'ar');
  return query.size ? '?' + query.toString() : './';
};
const arrow = '<svg class="arrow external-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7"/></svg>';
const next = '<span class="arrow" aria-hidden="true">→</span>';
const down = '<span class="arrow down" aria-hidden="true">↓</span>';
const button = (href, text, secondary = false) =>
  `<a class="action${secondary ? ' secondary' : ''}" href="${escape(href)}">${text}</a>`;
const link = (href, text, mark = next) =>
  `<a class="inline-link" href="${escape(href)}">${text} ${mark}</a>`;
const pic = (file, alt, extra = '') =>
  `<img src="assets/${file}.webp" alt="${escape(alt)}" ${extra}>`;
const media = (file, alt) => pic(file, alt, 'loading="lazy" decoding="async"');
const eyebrow = label => `<div class="eyebrow">${label}</div>`;
const quoteLabel = t('Request a Quote','اطلب عرض سعر');
const allProductsLabel = t('Find a Product','اعثر على منتج');
const coloursLabel = t('Explore Colours','استكشف الألوان');
const downloadLabel = t('Download Data Sheet (PDF)','نزّل ورقة البيانات (PDF)');
const legacyProducts = live + 'sub-product.php?id=13';
const logo = `<a class="brand" href="${url('home')}" aria-label="${t('Echo Paints home','إيكو للدهانات، الصفحة الرئيسية')}"><img src="assets/echo-logo.png" width="64" height="64" alt="Echo Paints"></a>`;

document.documentElement.lang = ar ? 'ar' : 'en';
document.documentElement.dir = ar ? 'rtl' : 'ltr';
const nav = [
  ['colours',t('Colours','الألوان')],
  ['products',t('Products','المنتجات')],
  ['projects',t('Projects','المشاريع')],
  ['sheets',t('Data Sheets','أوراق البيانات')],
  ['about',t('About Echo','عن إيكو')]
];
const captions = {
  colours: t('Colours','الألوان'),
  products: t('Products','المنتجات'),
  decorative: t('Decorative Paints','دهانات الديكور'),
  professional: t('Professional Coatings','الطلاءات الاحترافية'),
  walls: t('Walls & ceilings','الجدران والأسقف'),
  facades: t('Exterior façades','الواجهات الخارجية'),
  roofs: t('Roofs & waterproofing','الأسطح والعزل المائي'),
  wood: t('Wood','الخشب'),
  metal: t('Metal','المعادن'),
  floors: t('Floors & traffic areas','الأرضيات ومسارات المركبات'),
  interior: t('Interior','داخلي'),
  exterior: t('Exterior','خارجي'),
  traffic: t('Traffic marking','تخطيط الطرق'),
  sport: t('Sports surfaces','الملاعب الرياضية'),
  wallsurface: t('Walls and ceilings','الجدران والأسقف'),
  concrete: t('Concrete','الخرسانة'),
  plaster: t('Plaster','اللياسة'),
  asphalt: t('Asphalt','الإسفلت'),
  masonry: t('Masonry','المباني الحجرية'),
  matt: t('Matt','مطفي'),
  texture: t('Textured matt','مطفي محبّب'),
  gloss: t('Gloss','لامع')
};

const products = [
  {id:56, name:'Interior Emulsion (High Tone)', ar:'مستحلب داخلي (هاي تون)', image:'emulsion', path:'decorative', jobs:['walls'], applications:['interior'], surfaces:['wallsurface','concrete','plaster','masonry'], finish:'matt', lead:['Smooth matt emulsion for interior walls and ceilings, including prepared concrete, plaster and masonry.','دهان مستحلب مطفي ناعم للجدران والأسقف الداخلية، بما فيها الخرسانة واللياسة والأسطح الحجرية المهيّأة.']},
  {id:114, name:'Echo Roltex', ar:'إيكو رولتكس', image:'roltex', path:'decorative', jobs:['walls','facades'], applications:['interior','exterior'], surfaces:['wallsurface','concrete','plaster','masonry'], finish:'texture', lead:['Water-based textured coating for properly prepared walls, ceilings and façades. Available in fine, medium and coarse texture grades.','طلاء مائي محبّب للجدران والأسقف والواجهات المهيّأة جيدًا. يتوفر بثلاث درجات من الملمس: ناعم ومتوسط وخشن.']},
  {id:99, name:'Acrylic Roof Coating', ar:'طلاء أكريليك للأسطح', image:'roof', path:'professional', jobs:['roofs'], applications:['exterior'], surfaces:['concrete'], lead:['Water-based protective coating for sound exterior roofs with effective drainage. Suitable for properly prepared cured concrete, cement screeds and compatible existing coatings.','طلاء واقٍ مائي للأسطح الخارجية السليمة ذات التصريف الجيّد. يناسب الخرسانة المعالجة والمونة الإسمنتية والطلاءات القائمة المتوافقة بعد التحضير المناسب.']},
  {id:103, name:'Cementitious Waterproof Coating', ar:'طلاء إسمنتي عازل للمياه', image:'cementitious', path:'professional', jobs:['roofs'], applications:['interior','exterior'], surfaces:['concrete','masonry'], lead:['Acrylic coating mixed with cement on site for waterproofing prepared concrete and other suitable mineral substrates.','طلاء أكريليك يُخلط بالإسمنت في الموقع لعزل الخرسانة المهيّأة وغيرها من الأسطح الإسمنتية والحجرية المناسبة ضد المياه.']},
  {id:96, name:'Wood Varnish', ar:'ورنيش الخشب', image:'varnish', path:'decorative', jobs:['wood'], applications:['interior'], surfaces:['wood'], lead:['Clear varnish for suitable prepared interior wood. Consult the data sheet for application and substrate preparation.','ورنيش شفاف للخشب الداخلي المهيّأ. راجع ورقة البيانات لطريقة التطبيق وتحضير السطح.']},
  {id:53, name:'Red Oxide Primer', ar:'أساس الأكسيد الأحمر', image:'oxide', path:'professional', jobs:['metal'], applications:[], surfaces:['metal'], lead:['General-purpose alkyd primer for prepared iron and steel surfaces.','أساس ألكيدي متعدد الاستخدامات للأسطح المهيّأة من الحديد والفولاذ.']},
  {id:126, name:'Court Paint', ar:'طلاء الملاعب', image:'court-paint', path:'professional', jobs:['floors'], applications:['sport'], surfaces:['concrete','asphalt'], lead:['Acrylic surface coating for prepared sports courts and recreational areas.','طلاء أكريليك للملاعب والمناطق الترفيهية المهيّأة.']},
  {id:117, name:'Road Marking Paint', ar:'طلاء تخطيط الطرق', image:'road', path:'professional', jobs:['floors'], applications:['traffic'], surfaces:['concrete','asphalt'], lead:['Thermoplastic acrylic paint for road markings, parking areas and other suitable prepared traffic surfaces.','طلاء أكريليك حراري لتخطيط الطرق ومواقف السيارات وغيرها من الأسطح المرورية المهيّأة.']}
];
const productName = product => t(product.name,product.ar);
const productUrl = (product, colour = '') => url('product',{id:product.id,colour});
const selectedProduct = products.find(product => String(product.id) === params.get('id'));
const selectedColour = swatches.find(swatch => swatch.code === params.get('colour'));
const sheetFor = product => product.id === 99 ? 'assets/acrylic-roof-coating.pdf' : 'assets/tds-' + product.image + '.pdf';

function alternateLanguage() {
  const query = new URLSearchParams(location.search);
  if (ar) query.delete('lang'); else query.set('lang','ar');
  return query.size ? '?' + query.toString() : './';
}

function header() {
  const languageUrl = alternateLanguage();
  const navLinks = nav.map(([view,label]) =>
    `<a href="${url(view)}"${(page === view || view === 'products' && page === 'product') ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<a class="skip" href="#main">${t('Skip to content','انتقل إلى المحتوى')}</a>
    <div class="wrap topbar">${logo}<nav class="desktop-nav" aria-label="${t('Main navigation','التنقل الرئيسي')}">${navLinks}</nav>
      <div class="header-tools">
        <a class="lang" href="${escape(languageUrl)}" lang="${ar ? 'en' : 'ar'}">${t('العربية','English')}</a>
        <a class="action quote-top" href="${url('quote')}">${quoteLabel} ${arrow}</a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav"
          aria-label="${t('Menu','القائمة')}"><span aria-hidden="true">☰</span></button>
      </div>
    </div>
    <nav class="wrap mobile-nav" id="mobile-nav" aria-label="${t('Main navigation','التنقل الرئيسي')}" hidden>${navLinks}</nav>`;
}

function footer() {
  return `<div class="dark wrap">
    <div class="footer-main">
      <div>${logo}<p>${t('Made in Lebanon since 1985.','صُنع في لبنان منذ عام ١٩٨٥.')}</p></div>
      <div><h2>${t('Explore Echo','استكشف إيكو')}</h2>
        <div><a href="${url('products')}">${captions.products}</a></div>
        <div><a href="${url('sheets')}">${t('Technical Data Sheets','أوراق البيانات الفنية')}</a></div>
        <div><a href="${live}catalogue.php">${t('Colour catalogues','كتالوجات الألوان')}</a></div>
      </div>
      <div><h2>${t('Contact Echo','تواصل مع إيكو')}</h2>
        <div><a href="tel:+${phone}"><bdi>+961 71 300 779</bdi></a></div>
        <div><a href="mailto:info@echo-paints.com"><bdi>info@echo-paints.com</bdi></a></div>
        <div><a href="${url('about')}">${t('Industrial Zone, Kfarchima','المنطقة الصناعية، كفرشيما')}</a></div>
      </div>
    </div>
    <div class="footer-end"><a href="${url('quote')}">${quoteLabel}</a>
      <div class="socials">
        <a href="https://www.facebook.com/echo.paint">Facebook</a>
        <a href="https://www.instagram.com/echopaints/">Instagram</a>
        <a href="https://www.tiktok.com/@echopaints">TikTok</a>
        <a href="https://www.youtube.com/echopaints">YouTube</a>
        <a href="https://www.linkedin.com/in/echo-paint-1b718760/">LinkedIn</a>
      </div>
    </div>
  </div>`;
}

const icons = {
  walls:'<path d="M4 5h16v14H4zM9 19v-7h6v7M1 19h22"/>',
  facades:'<path d="M3 20V8l9-5 9 5v12H3zM7 10h2m6 0h2M7 14h2m6 0h2m-6 6v-4h2v4"/>',
  roofs:'<path d="m2 11 10-7 10 7M5 10v10h14V10M8 20v-5h8v5"/>',
  wood:'<path d="M4 3h16v18H4zM8 3v18m4-18c5 5-4 9 0 18m4-18v18"/>',
  metal:'<path d="M3 4h18v4h-7v8h7v4H3v-4h7V8H3z"/>',
  floors:'<path d="m2 14 10-5 10 5-10 5zM2 18l10 5 10-5M7 16l10-5m-10 0 10 5"/>'
};
const glyph = key => `<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;
const houseAlt = t('Living room with green walls, a pink ceiling and colourful furniture','غرفة جلوس بجدران خضراء وسقف وردي وأثاث ملوّن');
const factoryAlt = t('Production equipment and paint containers pictured on the Echo factory page','معدات إنتاج وعبوات دهان من صفحة مصنع إيكو');
const swatchCard = swatch => `<a class="swatch" href="${url('colours',{colour:swatch.code})}#selected-colour">
  <span class="swatch-sample" style="background:${swatch.hex}" aria-hidden="true"></span>
  <span class="swatch-info"><bdi>${escape(swatch.name)}</bdi><bdi>${swatch.code}</bdi></span>
</a>`;
const projectFigures = () => [
  ['building',t('Building façade','واجهة مبنى'),t('Multi-storey façade with balconies.','واجهة متعددة الطوابق مع شرفات.')],
  ['court',t('Outdoor sports court','ملعب رياضي خارجي'),t('Outdoor court with a red playing surface and white line markings.','ملعب خارجي بأرضية حمراء وخطوط بيضاء.')]
].map(([file,title,desc]) => `<figure class="project-card">${media(file,desc)}<figcaption><h3>${title}</h3></figcaption></figure>`).join('');
const trust = (onAbout = false) => `<div class="trust dark">
  ${media('factory',factoryAlt)}
  <div class="copy">${eyebrow(t('Since 1985','منذ عام ١٩٨٥'))}
    <h2>${t('Made in Lebanon.','صُنع في لبنان.')}</h2>
    <p>${t('Echo began producing paint in 1985. Our factory is in the industrial zone of Kfarchima, Lebanon.','بدأت إيكو تصنيع الدهانات عام ١٩٨٥. يقع مصنعنا في المنطقة الصناعية في كفرشيما، لبنان.')}</p>
    ${link(onAbout ? live + 'factory.php' : url('about'),t('Explore the factory','استكشف المصنع'))}
  </div>
</div>`;

function home() {
  const feature = ['920','950','930','960'].map(code => swatches.find(swatch => swatch.code === code));
  return `<section class="wrap hero">
    <div class="hero-copy">
      ${eyebrow(t('Lebanese paintmakers since 1985','نصنع الدهانات في لبنان منذ عام ١٩٨٥'))}
      <h1>${t('Colour for life.<br><em>Coatings for work.</em>','ألوان للحياة.<br><em>طلاءات للعمل.</em>')}</h1>
      <p>${t('Decorative paints for the spaces you live in and protective coatings for the surfaces you rely on.','دهانات ديكور للمساحات التي تعيش فيها وطلاءات واقية للأسطح التي تعتمد عليها.')}</p>
      <div class="actions">${button(url('colours'),coloursLabel + ' ' + next)}${button(url('products'),allProductsLabel,true)}</div>
    </div>
    <figure class="hero-photo">${pic('living-room',houseAlt,'width="675" height="900" fetchpriority="high"')}
      <figcaption>${t('Room inspiration from Echo’s gallery','إلهام للغرف من معرض إيكو')}</figcaption>
    </figure>
  </section>
  <section class="wrap audience" aria-label="${t('Explore our ranges','استكشف مجموعاتنا')}">
    <div class="audience-grid">
      <a href="${url('products',{range:'decorative'})}" class="path"><div><h2 style="font-size:clamp(1.9rem,3.2vw,3.15rem)">${captions.decorative}</h2><p>${t('Paints and finishes for walls, ceilings and wood.','دهانات وتشطيبات للجدران والأسقف والخشب.')}</p></div><span class="round-arrow">${next}</span></a>
      <a href="${url('products',{range:'professional'})}" class="path professional"><div><h2 style="font-size:clamp(1.9rem,3.2vw,3.15rem)">${captions.professional}</h2><p>${t('Coatings for construction, maintenance and industrial applications.','طلاءات للبناء والصيانة والاستخدامات الصناعية.')}</p></div><span class="round-arrow">${next}</span></a>
    </div>
  </section>
  <section class="wrap section surface">
    <div class="section-head"><h2>${t('What are you painting?','ما السطح الذي ستطليه؟')}</h2>${link(url('products'),t('Browse products','تصفّح المنتجات'))}</div>
    <div class="surface-grid">${Object.keys(icons).map(key =>
      `<a class="surface-tile" href="${url('products',{job:key})}">${glyph(key)}<span>${captions[key]}</span></a>`).join('')}</div>
  </section>
  <section class="palette-band"><div class="wrap section palette-grid">
    <figure class="palette-picture">${media('palette-room',t('Interior with coloured walls and a row of inspiration swatches','مساحة داخلية بجدران ملوّنة وصف من عينات الألوان'))}<figcaption>${t('Room inspiration from Echo’s gallery','إلهام للغرف من معرض إيكو')}</figcaption></figure>
    <div>${eyebrow(t('The Roltex colour collection','مجموعة ألوان رولتكس'))}
      <h2>${t('Earth tones and soft greens','درجات ترابية وخضراء هادئة')}</h2>
      <div class="swatches">${feature.map(swatchCard).join('')}</div>
      <p class="palette-note">${t('Digital previews from the published Roltex colour card. Check a physical sample before specifying.','معاينات رقمية من بطاقة ألوان رولتكس المنشورة. تحقّق من عيّنة فعلية قبل اعتماد اللون.')}</p>
      ${link(url('colours'),coloursLabel)}
    </div>
  </div></section>
  <section class="wrap section">
    <div class="section-head"><h2>${t('Projects in focus','مشاريع مختارة')}</h2>${link(url('projects'),t('View project gallery','شاهد معرض المشاريع'))}</div>
    <div class="project-grid">${projectFigures()}</div>
  </section>
  <section class="wrap" aria-label="${t('About our factory','عن مصنعنا')}">${trust()}</section>`;
}

function title(title, subtitle = '') {
  return `<div class="intro"><h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ''}</div>`;
}

function colours() {
  const names = ['Monocouche','Roltex','Sintex','Horizon','Flamingo',t('Echo Interior','إيكو للدهانات الداخلية')];
  return `<div class="wrap">${title(t('Explore Colours','استكشف الألوان'),t('Browse Echo’s Roltex colours by name or code, or open a published colour guide.','تصفّح ألوان رولتكس بالاسم أو الرمز، أو افتح أحد كتالوجات الألوان المنشورة.'))}
    ${selectedColour ? `<section class="selected-colour" id="selected-colour" aria-labelledby="swatch-title">
      <span class="swatch-sample" style="background:${selectedColour.hex}" aria-hidden="true"></span>
      <div><h2 id="swatch-title"><bdi>${escape(selectedColour.name)} · ${selectedColour.code}</bdi></h2>
      <p>${t('Echo Roltex textured finish','تشطيب إيكو رولتكس المحبّب')}</p>
      <div class="actions" style="margin-top:10px">${button(productUrl(products.find(p => p.id === 114), selectedColour.code),t('View compatible coating','اعرض الطلاء المتوافق'))}${link('assets/roltex-colour-card.pdf',t('Open Roltex colour card (PDF)','افتح بطاقة ألوان رولتكس (PDF)'),arrow)}</div></div>
    </section>` : ''}
    <label class="field">${t('Search by colour name or code','ابحث باسم اللون أو رمزه')}
      <input id="colour-search" type="search" dir="auto" placeholder="${t('e.g. Herb Garden or 950','مثل Herb Garden أو 950')}">
    </label>
    <p id="colour-results" class="fine" role="status" style="margin-top:10px"></p>
    <div class="swatches" id="colour-grid">${swatches.map(swatchCard).join('')}</div>
    <p class="palette-note">${t('Screen colours are approximations from the published card. Confirm colour and finish using a physical sample.','ألوان الشاشة تقريبية ومأخوذة من البطاقة المنشورة. أكّد اللون والتشطيب باستخدام عيّنة فعلية.')}</p>
    <section class="section"><h2>${t('Colour guides','كتالوجات الألوان')}</h2><ul class="guide-list">
    ${guides.map((guide,i) => `<li>${link(guide,`${names[i]} · PDF`,arrow)}</li>`).join('')}</ul></section>
  </div>`;
}

const filters = [
  ['range',t('Range','المجموعة'),['decorative','professional']],
  ['application',t('Application','الاستخدام'),['interior','exterior','sport','traffic']],
  ['surface',t('Surface','السطح'),['wallsurface','concrete','plaster','masonry','wood','metal','asphalt']],
  ['finish',t('Finish','التشطيب'),['matt','texture']]
];

function productList() {
  const job = Object.hasOwn(icons,params.get('job')) ? params.get('job') : '';
  const range = filters[0][2].includes(params.get('range')) ? params.get('range') : '';
  const headline = captions[job || range] || allProductsLabel;
  return `<div class="wrap">${title(headline,t('Filter featured Echo products by application, surface or finish.','صفِّ منتجات إيكو المختارة بحسب الاستخدام أو السطح أو التشطيب.'))}
    <form class="filters" id="filters" aria-label="${t('Filter products','تصفية المنتجات')}">
      <div class="filter-grid">
        ${filters.map(([key,label,options]) => `<label class="field"><span id="filter-${key}">${label}</span><select name="${key}" aria-labelledby="filter-${key}">
          <option value="">${t('All','الكل')}</option>${options.map(value =>
            `<option value="${value}"${params.get(key) === value ? ' selected' : ''}>${captions[value]}</option>`).join('')}
        </select></label>`).join('')}
      </div>
      <div class="filter-footer">${job ? link(url('products'),t('Clear job','أزل نوع العمل')) : ''}
        ${link(url('products',job ? {job} : {}),t('Reset filters','أعد ضبط عوامل التصفية'),'')}
        <p role="status" id="product-count"></p>
      </div>
    </form>
    <div class="product-list" id="product-results"></div>
    <p style="margin-top:20px">${link(legacyProducts,t('View Echo’s full catalogue','شاهد كتالوج إيكو الكامل'),arrow)}</p>
  </div>`;
}

function productDetail() {
  if (!selectedProduct) return `<div class="wrap">${title(t('Product unavailable','المنتج غير متاح'))}${link(url('products'),allProductsLabel)}</div>`;
  const product = selectedProduct;
  const colour = product.id === 114 ? selectedColour : undefined;
  const sheet = sheetFor(product);
  const terms = [
    [t('Application','الاستخدام'),product.applications],
    [t('Surface','السطح'),product.surfaces],
    ...(product.finish ? [[t('Finish','التشطيب'),[product.finish]]] : [])
  ].filter(([,values]) => values.length);
  return `<article class="wrap detail">
    <a class="breadcrumb" href="${url('products',{range:product.path})}">${captions.products} / ${captions[product.path]}</a>
    <div class="detail-grid">
      <div class="pack">${pic(product.image,t('Echo Paints packaging for ','عبوة إيكو للدهانات لمنتج ') + productName(product),'width="550" height="532"')}</div>
      <div>${eyebrow(captions[product.path])}<h1>${productName(product)}</h1>
        <p class="lead">${t(...product.lead)}</p>
        <dl class="facts">${terms.map(([key,values]) => `<div><dt>${key}</dt><dd>${values.map(value => captions[value]).join(t(', ','، '))}</dd></div>`).join('')}
          ${colour ? `<div><dt>${t('Selected colour','اللون المختار')}</dt><dd><bdi>${escape(colour.name)} · ${colour.code}</bdi></dd></div>` : ''}
        </dl>
        <div class="actions">
          ${button(url('quote',{id:product.id,colour:colour?.code}),quoteLabel + ' ' + arrow)}
          ${sheet ? `<a class="action secondary" href="${escape(sheet)}" download="Echo-${escape(product.name.replaceAll(' ', '-'))}-TDS.pdf">${downloadLabel} ${down}</a>` : button(url('sheets'),t('View Data Sheets','اعرض أوراق البيانات'),true)}
        </div>
        ${product.id === 99 ? `<p class="detail-note">${t('Confirm suitability for standing water, immersion and structural cracking with Echo before specifying. See the technical data sheet for limitations.','تحقّق مع إيكو من ملاءمة الطلاء للمياه الراكدة والغمر والتشققات الإنشائية قبل اعتماده. راجع ورقة البيانات الفنية لمعرفة القيود.')}</p>` : ''}
        ${product.id === 114 ? link(url('colours'),t('Browse Roltex colours','تصفّح ألوان رولتكس')) : ''}
        ${link(live + 'details.php?id=' + product.id,t('View original product listing','اعرض صفحة المنتج الأصلية'),arrow)}
      </div>
    </div>
  </article>`;
}

function sheets() {
  const list = [...documents].sort((a,b) => a.name.localeCompare(b.name,'en'));
  return `<div class="wrap">${title(t('Technical Data Sheets','أوراق البيانات الفنية'),t('Search Echo’s published documents by product name.','ابحث في مستندات إيكو المنشورة حسب اسم المنتج.'))}
    <label class="field">${t('Search by product name','ابحث باسم المنتج')}<input id="sheet-search" type="search" dir="auto" placeholder="Acrylic Roof Coating"></label>
    <p id="sheet-count" class="fine" role="status" style="margin-top:10px"></p>
    <ul class="doc-list" id="sheet-list">${list.map(doc => `<li><a href="${escape(doc.url)}"><bdi lang="en">${escape(doc.name)}</bdi><small>${doc.type} ${arrow}</small></a></li>`).join('')}</ul>
  </div>`;
}

function projects() {
  const coastal = ['920','930','950','960'].map(code => swatches.find(swatch => swatch.code === code));
  return `<div class="wrap">${title(t('Projects','المشاريع'),t('Building and sports-surface photography published by Echo.','صور المباني والملاعب المنشورة لدى إيكو.'))}
    <div class="project-grid">${projectFigures()}</div>
    <section class="section"><div class="section-head"><h2>${t('Colour inspiration','إلهام بالألوان')}</h2>${link(url('colours'),coloursLabel)}</div>
      <div class="palette-grid"><figure class="palette-picture">${media('living-room',houseAlt)}<figcaption>${t('Room inspiration from Echo’s gallery','إلهام للغرف من معرض إيكو')}</figcaption></figure>
      <div class="swatches">${coastal.map(swatchCard).join('')}</div></div>
    </section></div>`;
}

function about() {
  return `<div class="wrap">${title(t('About Echo Paints','عن إيكو للدهانات'),t('A Lebanese manufacturer of decorative paints and protective coatings.','شركة لبنانية تصنّع دهانات الديكور والطلاءات الواقية.'))}
    ${trust(true)}
    <div class="section">${link(live + 'about.php',t('Read more about Echo','اقرأ المزيد عن إيكو'),arrow)}<br>${link(url('quote'),t('Contact Echo','تواصل مع إيكو'))}</div></div>`;
}

function quotePage() {
  const product = selectedProduct;
  const colour = product?.id === 114 ? selectedColour : undefined;
  const subject = t('Quote enquiry','طلب عرض سعر') + (product ? ' — ' + product.name : '');
  const start = t('Hello Echo Paints, I would like a quote','مرحبًا إيكو للدهانات، أود الحصول على عرض سعر');
  const forProduct = product ? t(' for ',' لمنتج ') + product.name : '';
  const colourText = colour ? ' (' + colour.name + ' ' + colour.code + ')' : '';
  const initial = start + forProduct + colourText + '.';
  const whatsapp = message => 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  const email = message => 'mailto:info@echo-paints.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
  return `<div class="wrap">${title(quoteLabel,t('Tell Echo what you’re painting, the approximate area and where the project is based.','أخبر إيكو بالسطح المراد طلاؤه والمساحة التقريبية وموقع المشروع.'))}
    <div class="enquiry">
      <div class="enquiry-panel">${product ? `<p style="margin-bottom:12px"><strong>${t('Product','المنتج')}${t(': ','：')}<bdi>${productName(product)}${escape(colourText)}</bdi></strong></p>` : ''}
        <label class="field" for="enquiry-text">${t('Your enquiry','استفسارك')}
          <textarea id="enquiry-text" dir="auto" rows="5">${escape(initial)}</textarea>
        </label>
        <div class="actions">
          <a id="whatsapp" class="action" href="${escape(whatsapp(initial))}">${t('Continue on WhatsApp','تابع على واتساب')} ${arrow}</a>
          <a id="email" class="action secondary" href="${escape(email(initial))}">${t('Open in email','افتح في البريد الإلكتروني')}</a>
        </div>
        <p class="fine">${t('Review and send your message in WhatsApp or your email app.','راجع رسالتك وأرسلها من واتساب أو تطبيق البريد الإلكتروني.')}</p>
      </div>
      <aside class="enquiry-panel"><h2>${t('Contact Echo','تواصل مع إيكو')}</h2>
        <p>${link('tel:+' + phone,'<bdi>+961 71 300 779</bdi>','')}</p>
        <p>${link('mailto:info@echo-paints.com','<bdi>info@echo-paints.com</bdi>','')}</p>
        <p>${t('Industrial Zone, Kfarchima, Lebanon','المنطقة الصناعية، كفرشيما، لبنان')}</p>
      </aside>
    </div></div>`;
}

const views = {home,colours,products:productList,product:productDetail,sheets,projects,about,quote:quotePage};
document.title = (page === 'home' ? t('Paints and Coatings Made in Lebanon','دهانات وطلاءات صنعت في لبنان') :
  nav.find(([view]) => view === page)?.[1] || (selectedProduct ? productName(selectedProduct) : quoteLabel)) + ' | Echo Paints';
document.querySelector('#header').innerHTML = header();
document.querySelector('#main').innerHTML = (Object.hasOwn(views,page) ? views[page] : home)();
document.querySelector('#footer').innerHTML = footer();

const menu = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  mobileNav.hidden = !open;
  menu.firstElementChild.textContent = open ? '×' : '☰';
}
menu.addEventListener('click',() => setMenu(mobileNav.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    setMenu(false);
    menu.focus();
  }
});

function searchable(inputId, containerId, countId, emptyText) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const items = [...document.getElementById(containerId).children];
  const count = document.getElementById(countId);
  function update() {
    const query = input.value.trim().toLocaleLowerCase().replace(/[٠-٩]/g,digit => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit));
    items.forEach(item => {
      item.hidden = !item.textContent.toLocaleLowerCase().replace(/\s+/g,' ').includes(query);
    });
    const shown = items.filter(item => !item.hidden).length;
    count.textContent = shown ? t(`${shown} results`,`${shown} نتائج`) : emptyText;
  }
  input.addEventListener('input',update);
  update();
}
searchable('colour-search','colour-grid','colour-results',t('No colours found.','لم تُعثر على ألوان.'));
searchable('sheet-search','sheet-list','sheet-count',t('No data sheets found.','لم تُعثر على أوراق بيانات.'));

const form = document.querySelector('#filters');
if (form) {
  const job = Object.hasOwn(icons,params.get('job')) ? params.get('job') : '';
  function filterProducts() {
    const values = Object.fromEntries(new FormData(form));
    const shown = products.filter(product =>
      (!job || product.jobs.includes(job)) &&
      (!values.range || product.path === values.range) &&
      (!values.application || product.applications.includes(values.application)) &&
      (!values.surface || product.surfaces.includes(values.surface)) &&
      (!values.finish || product.finish === values.finish));
    document.querySelector('#product-count').textContent = shown.length ?
      t(`${shown.length} featured ${shown.length === 1 ? 'product' : 'products'}`,`${shown.length} من المنتجات المختارة`) :
      t('No matches. Try clearing a filter.','لا توجد نتائج. جرّب إزالة أحد عوامل التصفية.');
    document.querySelector('#product-results').innerHTML = shown.map(product =>
      `<a class="product-card" href="${productUrl(product)}"><div class="pack">${media(product.image,'')}</div>
      <h2>${productName(product)}</h2><p>${product.jobs.map(job => captions[job]).join(t(' · ','، '))}</p>
      <span aria-hidden="true">${next}</span></a>`).join('');
    history.replaceState(null,'',url('products',{job,...values}));
    document.querySelector('.lang').href = alternateLanguage();
  }
  form.addEventListener('change',filterProducts);
  form.addEventListener('submit',event => event.preventDefault());
  filterProducts();
}

const enquiryText = document.querySelector('#enquiry-text');
if (enquiryText) {
  const wa = document.querySelector('#whatsapp');
  const email = document.querySelector('#email');
  const publishedEmail = new URL(email.href);
  const subject = publishedEmail.searchParams.get('subject');
  enquiryText.addEventListener('input',() => {
    const message = enquiryText.value.trim();
    wa.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
    email.href = 'mailto:info@echo-paints.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
  });
}
