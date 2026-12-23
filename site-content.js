/* Shared approved assets also cover images inserted by the existing news galleries. */
(() => {
  const isZh = (document.documentElement.lang || '').toLowerCase().startsWith('zh');
  const scriptEl = document.currentScript || document.querySelector('script[src*="site-content.js"]');
  const scriptSrc = scriptEl ? (scriptEl.getAttribute('src') || '') : '';
  const rootPrefix = (scriptSrc.startsWith('../') || isZh || location.pathname.includes('/zh/')) ? '../' : '';
  const base = rootPrefix + 'images/approved/';
  const replacements = {
    'hero-engineering.png': ['cctv-engineer.jpg', isZh ? '佩戴手套並扣好安全帽帽帶的冠天工程師' : 'Crown Sky engineer wearing gloves and a fastened helmet chin strap'],
    'hero-infra.png': ['bonding.jpg', isZh ? '隧道等電位聯結及相關機電工程' : 'Tunnel bonding and associated electrical works'],
    'elec.png': ['switchboard.jpg', isZh ? '冠天總配電掣櫃安裝工程' : 'Crown Sky main switchboard installation'],
    'aa.png': ['busduct.jpg', isZh ? '屋宇裝備安裝及電力設備工程' : 'Building services installation and electrical equipment'],
    'svc-maint.png': ['motor-test.jpg', isZh ? '捲閘摩打維修保養及測試' : 'Shutter motor maintenance and testing'],
    'safety.png': ['safety-monitor.jpg', isZh ? '佩戴手套進行氣體檢測安全巡查' : 'Gloved safety inspection using a gas detection monitor'],
    'mep.png': ['cctv-engineer.jpg', isZh ? '佩戴手套並扣好安全帽帽帶的冠天工程師' : 'Crown Sky engineer wearing gloves and a fastened helmet chin strap'],
    'workshop.png': ['ahu-plant.jpg', isZh ? '空氣處理及通風設備' : 'Air handling and ventilation equipment'],
    'plant.png': ['ahu-plant.jpg', isZh ? '空氣處理及通風設備' : 'Air handling and ventilation equipment'],
    'maint.png': ['cctv-engineer.jpg', isZh ? '佩戴手套並扣好安全帽帽帶的冠天工程師' : 'Crown Sky engineer wearing gloves and a fastened helmet chin strap'],
    'tunnel.png': ['load-test.jpg', isZh ? '隧道設備負載測試' : 'Tunnel equipment load testing'],
    'eng-team.png': ['cctv-engineer.jpg', isZh ? '佩戴手套並扣好安全帽帽帶的冠天工程師' : 'Crown Sky engineer wearing gloves and a fastened helmet chin strap'],
    'detail.png': ['cctv-engineer.jpg', isZh ? '佩戴手套並扣好安全帽帽帶的冠天工程師' : 'Crown Sky engineer wearing gloves and a fastened helmet chin strap'],
    'career.png': ['annual-dinner.jpg', isZh ? '冠天團隊於公司週年晚宴合照' : 'Crown Sky team at the company annual dinner'],
    'corridor.png': ['annual-dinner.jpg', isZh ? '冠天團隊於公司週年晚宴合照' : 'Crown Sky team at the company annual dinner'],
    'toast.png': ['office-toast.jpg', isZh ? '冠天新辦公室開幕酒會' : 'Reception at the Crown Sky office opening'],
    'gen_5734c89653_923491c031749afb.png': ['busduct.jpg', isZh ? '冠天電力安裝工程' : 'Crown Sky electrical installation'],
    'gen_a2be35c460_08a34e92f4c18628.png': ['ahu-plant.jpg', isZh ? '鐵路車站屋宇裝備空氣處理設備' : 'Air handling equipment for railway station building services'],
    'gen_54bec2570f_af50601a4d8c49e3.png': ['annual-backdrop.jpg', isZh ? '冠天週年晚宴佈景板' : 'Crown Sky anniversary gala backdrop'],
    'gen_c545d13cac_5299a02c2cbcfad8.png': ['office-meeting.jpg', isZh ? '冠天辦公室會議區' : 'Crown Sky office meeting area'],
    '1b4755a1-09db-40f1-9175-bff22ef427ce.png': ['office-meeting.jpg', isZh ? '冠天辦公室會議區' : 'Crown Sky office meeting area'],
    'a0e5a73a-69b8-4d56-a9f2-b3f60810c1f8.png': ['otto-law.jpg', isZh ? '羅家俊（Otto Law）' : 'Otto Law'],
    'e2e86c11-60db-4e58-81e0-33b78af928d1.png': ['otto-law.jpg', isZh ? '羅家俊（Otto Law），董事總經理' : 'Otto Law, Managing Director'],
    '71ce27b7-43bb-44a6-b559-c73566db322d.png': ['kan-leung.jpg', 'Kan Leung'],
    '1bf44496-aa49-476b-8bfc-83c4cd965901.png': ['keith-chow.jpg', 'Keith Chow'],
    '799aec1a-25ea-49db-838e-a456edd72f26.png': ['keith-chow.jpg', 'Keith Chow'],
    '5773b060-efac-4896-b8da-f0beeeaec1a3.png': ['bobo-li.jpg', 'Bobo Li'],
    'fb53067c-0efe-4a8d-87ac-62392bb36761.png': ['crown-sky-colour.png', isZh ? '冠天工程彩色標誌' : 'Crown Sky full colour logo'],
    'e046e575-9fbe-4200-b64c-acad71927ebc.png': ['caring-construction.jpg', isZh ? '建造業關愛機構' : 'Caring Organisation in Construction'],
    'crown-sky-logo.png': ['crown-sky-colour.png', isZh ? '冠天工程彩色標誌' : 'Crown Sky full colour logo'],
    '0727-Crown Sky ISO Logo.png': ['iso-accreditation.jpg', isZh ? 'ISO 9001、ISO 14001 及 ISO 45001 認證標誌' : 'ISO 9001, ISO 14001 and ISO 45001 accreditation logos']
  };
  function approveImage(img) {
    const src = decodeURIComponent(img.getAttribute('src') || '');
    if (src.includes('/approved/')) return;
    const entry = Object.entries(replacements).find(([key]) => src.includes(key));
    if (!entry) return;
    img.src = base + entry[1][0];
    img.alt = entry[1][1];
  }
  function scan(node) {
    if (node.nodeType !== 1) return;
    if (node.matches('img')) approveImage(node);
    node.querySelectorAll('img').forEach(approveImage);
  }
  // Run before the page is painted, including images created by modal templates.
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') approveImage(record.target);
      else record.addedNodes.forEach(scan);
    }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  const campaigns = [
    ['Heart caring.png', isZh ? '心連心關愛約章' : 'Heart Caring Charter'],
    ['cpas-white.png', isZh ? '建造業「誠建約章」2.0' : 'Construction Industry Integrity Charter 2.0'],
    ['harmony.jpg', isZh ? '融合職場機構 — Harmony@Workplace Organisation' : 'Harmony@Workplace Organisation — 融合職場機構'],
    ['heart-caring-plus.jpg', isZh ? '「心」關懷公司 Plus' : 'Heart Caring Company Plus'],
    ['joyful.jpg', isZh ? '「好心情@健康工作間」約章' : 'Joyful@Healthy Workplace'],
    ['outdoor-lighting.jpg', isZh ? '《戶外燈光約章》／「無鎢絲燈泡」節能約章' : 'Energy Saving Charter on No Incandescent Light Bulbs'],
    ['energy-saving.jpg', isZh ? '《節能約章 2026》' : 'Energy Saving Charter 2026'],
    ['mental-health.jpg', isZh ? '精神健康友善機構' : 'Mental Health Friendly Organisation'],
    ['connected.jpg', isZh ? '同行職場機構 — Connected@Workplace Organisation' : 'Connected@Workplace Organisation'],
    ['racial-diversity.jpg', isZh ? '職場種族多元共融' : 'Racial Diversity and Inclusion in the Workplace'],
    ['caring-construction-trimmed.webp', isZh ? '建造業關愛機構 — Caring Organisation in Construction' : '建造業關愛機構 — Caring Organisation in Construction'],
    ['inclusive-organisation.jpg', isZh ? '共融機構 — Inclusive Organisation' : '共融機構 — Inclusive Organisation']
  ];
  document.addEventListener('DOMContentLoaded', () => {
    scan(document.documentElement);
    document.getElementById('footer-caring-org')?.remove();
    const iso = document.getElementById('footer-iso');
    if (iso) {
      const section = document.createElement('section');
      section.id = 'footer-campaigns';
      section.setAttribute('aria-labelledby', 'campaigns-title');
      const heading = document.createElement('h4');
      heading.id = 'campaigns-title';
      heading.className = 'campaign-logos-title';
      heading.textContent = isZh ? '我們的約章與承諾' : 'Our Campaigns & Commitments';
      const grid = document.createElement('div');
      grid.className = 'campaign-logos';
      campaigns.forEach(([src, alt]) => {
        const item = document.createElement('div');
        item.className = 'campaign-logo';
        const image = document.createElement('img');
        image.src = base + src;
        image.alt = alt;
        image.loading = 'lazy';
        item.append(image);
        if (src === 'caring-construction-trimmed.webp') {
          item.classList.add('campaign-logo-caring');
          image.alt = '';
          const label = document.createElement('span');
          label.className = 'caring-logo-label';
          label.innerHTML = '<span class="caring-logo-status">RECOGNISED</span><strong lang="zh-Hant">建造業關愛機構</strong><span class="caring-logo-en"><span class="caring-logo-phrase">Caring Organisation</span> <span class="caring-logo-tail">in Construction</span></span>';
          item.append(label);
        }
        grid.append(item);
      });
      section.append(heading, grid);
      iso.before(section);
    }
    const mobileNav = document.querySelector('#mobile-menu nav');
    if (mobileNav && !mobileNav.querySelector('.mobile-lang-switch')) {
      const currentFile = decodeURIComponent(location.pathname.split('/').pop() || '');
      const slugMap = {
        '': '',
        'index.html': '',
        '11-Crown Sky Engineering - Home E.html': '',
        '1-Crown Sky Engineering - About.html': 'about',
        '2-Crown Sky Engineering - Awards.html': 'awards',
        '3-Crown Sky Engineering - Compan.html': 'milestones',
        '4-Crown Sky Engineering - Our Se.html': 'services',
        '5-Crown Sky Engineering - Projec.html': 'projects',
        '6-Crown Sky Engineering - Sustai.html': 'sustainability',
        '8-Crown Sky Engineering - Career.html': 'careers',
        '9-Crown Sky Engineering - Contac.html': 'contact',
        '10-Crown Sky Engineering - Leader.html': 'leadership',
        '12-Crown Sky Engineering - News a.html': 'news'
      };
      const targetSlug = Object.prototype.hasOwnProperty.call(slugMap, currentFile) ? slugMap[currentFile] : currentFile;
      const langRow = document.createElement('div');
      langRow.className = 'mobile-lang-switch flex items-center gap-3 pt-5 text-sm font-bold tracking-widest';
      if (isZh) {
        langRow.innerHTML = `<a href="../${targetSlug}" class="text-white/70 hover:text-white transition-colors">EN</a><span class="text-white/30">/</span><span class="text-accent" aria-current="page">繁體中文</span>`;
      } else {
        langRow.innerHTML = `<span class="text-accent" aria-current="page">EN</span><span class="text-white/30">/</span><a href="zh/${targetSlug}" class="text-white/70 hover:text-white transition-colors">繁體中文</a>`;
      }
      mobileNav.append(langRow);
    }
    const whatsapp = document.querySelector('#footer-connect a[aria-label="WhatsApp"]');
    if (whatsapp) {
      whatsapp.setAttribute('aria-label', 'Instagram');
      whatsapp.innerHTML = '<i class="fa-brands fa-instagram"></i>';
    }
    const socialLinks = {
      Facebook: 'https://www.facebook.com/p/Crown-Sky-Engineering-Limited-61594954906346/',
      Instagram: 'https://www.instagram.com/crownskyhk/',
      LinkedIn: 'https://hk.linkedin.com/company/crown-sky-engineering-limited'
    };
    Object.entries(socialLinks).forEach(([name, url]) => {
      const link = document.querySelector(`#footer-connect a[aria-label="${name}"]`);
      if (!link) return;
      link.href = url;
      link.title = isZh ? `冠天工程有限公司 ${name}` : `Crown Sky Engineering Limited on ${name}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
    const email = document.querySelector('#footer-connect a[href^="mailto:"]');
    if (email) email.href = 'mailto:info@crownsky.hk';
    // Language and legal destinations are not published on this site.
    document.querySelectorAll('#header a[href="#"], footer a[href="#"]').forEach(link => {
      link.removeAttribute('href');
    });
    if (new URLSearchParams(location.search).get('cms_preview') === '1' && window.parent !== window) {
      const s = document.createElement('script');
      s.src = rootPrefix + 'cs-admin/preview-bridge.js?v=1';
      document.head.appendChild(s);
    }
  });
})();
