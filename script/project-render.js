(function (root) {
  const SITE_URL = 'https://vyshnevsky.com';
  const T = s => (root.I18N && root.I18N[s]) || s;
  const base = () => (root.LANG === 'pl' ? '/pl' : '');

  const asset = src => {
    if (!src || /^([a-z]+:)?\/\//i.test(src) || src.startsWith('/') || src.startsWith('data:')) return src;
    return '/' + src;
  };

  const SMALL = 960;
  const smallSrc = src => src.replace(/\.webp$/, `-${SMALL}.webp`);
  const srcset = src => /^\/?images\/[^/]+\.webp$/.test(src) ? `${asset(smallSrc(src))} ${SMALL}w, ${asset(src)} 1920w` : '';

  const bgSrc = src => srcset(src) ? asset(smallSrc(src)) : asset(src);

  const projectPath = p => `${base()}/projects/${p.slug}/`;
  const projectUrl = p => SITE_URL + projectPath(p);

  const hasLive = p => p.liveUrl && p.liveUrl !== '#';

  const arrowRight = '<span class="btn__icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
  const arrowLeft = '<span class="btn__icon btn__icon--left"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></span>';
  const arrowUpRight = '<span class="btn__icon btn__icon--up-right"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span>';
  const star = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';

  function heroMeta(p) {
    const ctx = [p.country, p.year].filter(Boolean);
    return (p.type ? `<span class="pd-badge-type">${p.type}</span>` : '') +
      (ctx.length ? `<span class="pd-badge-context">${ctx.join(' · ')}</span>` : '');
  }

  function heroActions(p) {
    let html = '';
    if (hasLive(p)) {
      html += `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="pd-hero-btn btn btn--primary">${T('View Demo')} ${arrowUpRight}</a>`;
    }
    if (p.codeUrl) {
      html += `<a href="${p.codeUrl}" target="_blank" rel="noopener noreferrer" class="pd-hero-btn btn btn--secondary">${T('View Code')} ${arrowUpRight}</a>`;
    }
    html += `<a href="${base()}/?section=contact" class="pd-hero-btn btn btn--secondary">${T('Start a Similar Project')} ${arrowRight}</a>`;
    return html;
  }

  function left(p) {
    let html = '';
    if (p.caseStudy) {
      const c = p.caseStudy;
      html += '<div class="pd-case">';
      if (c.challenge) html += `<div class="pd-section-label">${T('The Challenge')}</div><p class="pd-case-text">${c.challenge}</p>`;
      if (c.approach && c.approach.length) html += `<div class="pd-section-label">${T('How I Built It')}</div><ul class="pd-case-list">${c.approach.map(a => `<li>${a}</li>`).join('')}</ul>`;
      if (c.result) html += `<div class="pd-section-label">${T('Result')}</div><p class="pd-case-text pd-case-result">${c.result}</p>`;
      html += '</div>';
    }
    if (p.deliverables && p.deliverables.length) {
      html += `<div class="pd-section-label">${T('What I Did')}</div><ul class="pd-deliverables">`;
      p.deliverables.forEach((d, i) => {
        html += `<li class="pd-del-item"><span class="pd-del-text">${d}</span><span class="pd-del-num">${String(i + 1).padStart(2, '0')}</span></li>`;
      });
      html += '</ul>';
    }
    if (p.review) {
      const r = p.review;
      const li = /linkedin/i.test(r.platform || '');
      const stars = !li && r.stars ? `<div class="pd-review-stars" aria-label="${r.stars} ${T('out of 5 stars')}">${star.repeat(r.stars)}</div>` : '';
      const src = li ? `<div class="pd-review-src">${T('LinkedIn recommendation')}</div>` : '';
      const platform = !li && r.platform ? `<span class="pd-review-platform pd-review-platform--${r.platform.toLowerCase()}">${r.platform}</span>` : '';
      const location = r.country ? `<span class="pd-review-location">${r.country}</span>` : '';
      const role = r.role ? `<div class="pd-review-role">${r.role.replace(/&/g, '&amp;')}</div>` : '';
      const r2 = p.review2;
      const sub = r2 ? `<div class="pd-review-sub"><div class="pd-review-sub-head"><span class="pd-review-sub-label">${T(`${r2.platform} review`)}</span><span class="pd-review-sub-stars" aria-label="5 ${T('out of 5 stars')}">${star.repeat(5)}</span></div><blockquote class="pd-review-sub-quote">"${r2.text}"</blockquote><span class="pd-review-sub-author">— ${r2.author}</span></div>` : '';
      const initials = r.initials || (r.author ? r.author.slice(0, 2).toUpperCase() : '?');
      const flags = { 'United Kingdom': 'gb', 'Wielka Brytania': 'gb', 'United States': 'us', 'USA': 'us', 'Stany Zjednoczone': 'us', 'Canada': 'ca', 'Kanada': 'ca', 'Poland': 'pl', 'Polska': 'pl', 'Italy': 'it', 'Włochy': 'it', 'Kazakhstan': 'kz', 'Kazachstan': 'kz' };
      const fc = flags[r.country];
      const avatar = fc ? `<div class="pd-review-avatar pd-review-avatar--flag"><img src="/images/flags/${fc}.svg" alt="${r.country}" width="40" height="40" loading="lazy" decoding="async"></div>` : `<div class="pd-review-avatar">${initials}</div>`;
      const tags = li ? (r.country ? `<div class="pd-review-tags">${location}</div>` : '') : `<div class="pd-review-tags">${location}${platform}</div>`;
      html += `<div class="pd-review${li ? ' pd-review--li' : ''}">${src}${stars}<blockquote class="pd-review-quote">"${r.text}"</blockquote><div class="pd-review-footer">${avatar}<div class="pd-review-meta"><div class="pd-review-author">${r.author}</div>${role}${tags}</div></div>${sub}</div>`;
    }
    return html;
  }

  function sidebar(p) {
    let html = '';
    if (hasLive(p)) {
      html += `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="pd-live-banner"><span class="pd-live-banner-label">${T('View Demo')}</span><span class="pd-live-banner-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M7 7h10v10"/></svg></span></a>`;
    }
    html += `<div class="pd-sidebar-box"><div class="pd-sb-head">${T('Get in touch')}</div><div class="pd-sb-body"><div class="pd-sb-cta"><a href="${base()}/?section=contact" class="pd-sb-btn btn btn--primary btn--s">${T('Start a Similar Project')} ${arrowRight}</a><a href="${base()}/projects/" class="pd-sb-btn btn btn--secondary btn--s btn--icon-left">${arrowLeft} ${T('All Projects')}</a></div></div></div>`;
    const fields = [
      p.type && { label: T('Project Type'), val: p.type, accent: true },
      p.year && { label: T('Year'), val: p.year },
      p.country && { label: T('Country'), val: p.country },
      p.client && { label: T('Client'), val: p.client },
      p.platform && { label: T('Platform'), val: p.platform },
    ].filter(Boolean);
    if (fields.length) {
      html += `<div class="pd-sidebar-box"><div class="pd-sb-head">${T('Project Info')}</div><div class="pd-sb-body">`;
      fields.forEach(f => {
        html += `<div class="pd-sb-field"><div class="pd-sb-field-label">${f.label}</div><div class="pd-sb-field-val${f.accent ? ' accent' : ''}">${f.val}</div></div>`;
      });
      if (p.stack && p.stack.length) {
        html += `<div class="pd-sb-field"><div class="pd-sb-field-label">${T('Tech Stack')}</div><div class="pd-sb-field-chips">${p.stack.map(t => `<span class="pd-sb-chip">${t}</span>`).join('')}</div></div>`;
      }
      html += '</div></div>';
    }
    return html;
  }

  function media(p) {
    const list = [];
    if (p.image) list.push({ type: 'image', src: p.image });
    (p.gallery || []).forEach(m => list.push(m));
    return list.map(m => ({ type: m.type, src: asset(m.src) }));
  }

  function galleryCount(p) {
    const n = media(p).length;
    if (root.LANG === 'pl') {
      const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14);
      return `${n} ${n === 1 ? 'zdjęcie' : few ? 'zdjęcia' : 'zdjęć'}`;
    }
    return `${n} ${n === 1 ? 'image' : 'images'}`;
  }

  function gallery(p) {
    const raw = [];
    if (p.image) raw.push({ type: 'image', src: p.image });
    (p.gallery || []).forEach(m => raw.push(m));
    const list = media(p);
    return list.map((m, i) => {
      const set = m.type === 'video' ? '' : srcset(raw[i].src);
      const el = m.type === 'video'
        ? `<video src="${m.src}" muted loop preload="metadata" playsinline></video>`
        : `<img src="${m.src}"${set ? ` srcset="${set}" sizes="(max-width: 900px) 50vw, 33vw"` : ''} alt="${p.title} — ${i + 1}" loading="lazy">`;
      return `<div class="pd-gal-item${m.type === 'video' ? ' is-video' : ''}" role="button" tabindex="0" data-index="${i}" aria-label="${T('Open image')} ${i + 1} / ${list.length}">${el}<div class="pd-gal-overlay"></div><span class="pd-gal-num">${String(i + 1).padStart(2, '0')}</span></div>`;
    }).join('');
  }

  function navCard(p, isNext) {
    const dir = isNext
      ? `${T('Next')} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`
      : `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg> ${T('Previous')}`;
    return `<a class="pd-nav-card${isNext ? ' is-next' : ''}" href="${projectPath(p)}"><div class="pd-nav-card-bg" style="${p.image ? `background-image:url(${bgSrc(p.image)})` : ''}"></div><div class="pd-nav-card-overlay"></div><div class="pd-nav-card-body"${isNext ? ' style="text-align:right;"' : ''}><div class="pd-nav-dir"${isNext ? ' style="justify-content:flex-end;"' : ''}>${dir}</div><div class="pd-nav-title">${p.title}</div></div></a>`;
  }

  function nav(projects, p) {
    const i = projects.indexOf(p);
    const prev = projects[i - 1];
    const next = projects[i + 1];
    if (!prev && !next) return '';
    return (prev ? navCard(prev, false) : '<div></div>') + (next ? navCard(next, true) : '<div></div>');
  }

  root.ProjectRender = { SITE_URL, SMALL, smallSrc, srcset, bgSrc, asset, projectPath, projectUrl, heroMeta, heroActions, left, sidebar, media, galleryCount, gallery, nav };
})(typeof window !== 'undefined' ? window : globalThis);
