/* Builds the About, Products and Contact panel content from PORTFOLIO (js/data.js).
   Used by the page at runtime and by scripts/prerender.js, which writes the same HTML
   into index.html so search engines and AI tools can read it without running JavaScript. */
const Panels = (() => {
  const esc = v => String(v).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const chips = (items, cls = '') => `<div class="chips ${cls}">${items.map(i => `<span class="chip">${esc(i)}</span>`).join('')}</div>`;

  const aboutSub = D => `${D.role} · ${D.location}`;

  /* live and more-work sections (About panel). Products have their own tab. */
  function projectSections(D) {
    const work = D.projects.map(x => `<li><span class="when">${esc(x.year)}</span><div><b>${esc(x.title)}</b>
    <p>${esc(x.summary)}</p><ul>${x.points.map(pt => `<li>${esc(pt)}</li>`).join('')}</ul>${chips(x.stack)}</div></li>`).join('');
    const live = D.liveProjects.map(x => `<li><span class="when">${esc(x.type)}</span><div><b>${esc(x.title)}</b>
    <p>${esc(x.summary)}</p>${chips(x.stack)}<a class="p-out" href="${esc(x.url)}" target="_blank" rel="noopener">Open ${esc(x.title)} ↗</a>${x.source ? ` <a class="p-out" href="${esc(x.source)}" target="_blank" rel="noopener">Source code ↗</a>` : ''}${x.password ? ` <span class="where">(password ${esc(x.password)})</span>` : ''}</div></li>`).join('');
    return `
    <section class="p-sec"><h3>// live projects</h3><ul class="tl">${live}</ul></section>
    <section class="p-sec"><h3>// more work</h3><ul class="tl">${work}</ul></section>`;
  }

  function about(D) {
    const c = D.contact;
    const skills = D.skills.map((g, i) => `<div class="p-sub">${esc(g.group)}</div>${chips(g.items, i ? 'next' : '')}`).join('');
    const exp = D.experience.map(x => `<li><span class="when">${esc(x.period)}</span><div><b>${esc(x.title)}</b>
    <span class="where">${esc(x.place)}</span>${x.text ? `<p>${esc(x.text)}</p>` : ''}</div></li>`).join('');
    return `
    <section class="p-sec">
      <div class="p-me"><img src="/${esc(D.photo)}" alt="${esc(D.name)}" width="72" height="72" loading="lazy">
        <div><b>${esc(D.name)}</b><span>${esc(D.role)} · ${esc(D.location)}</span></div></div>
      <span class="p-status">${esc(D.status)}</span>
    </section>
    <section class="p-sec"><h3>// ${esc(D.heroTitle.toLowerCase())}</h3><p>${esc(D.heroIntro)}</p>
      ${D.about.map(t => `<p>${esc(t)}</p>`).join('')}</section>
    <section class="p-sec"><h3>// skills</h3>${skills}</section>
    <section class="p-sec"><h3>// experience and education</h3><ul class="tl">${exp}</ul></section>
    ${projectSections(D)}
    <section class="p-sec p-btns">
      <a class="p-btn" href="/${c.cv.split('/').map(encodeURIComponent).join('/')}" download>Download CV ↓</a>
      <button class="p-btn ghost" type="button" data-open="pContact">Contact me →</button>
    </section>`;
  }

  function products(D) {
    const items = D.products.map(x => {
      const [main, ...rest] = x.links;
      const a = (l, cls) => `<a class="${cls}" href="${esc(l.url)}"${l.external ? ' target="_blank" rel="noopener"' : ''}>${esc(l.label)}${l.external ? ' ↗' : ' →'}</a>`;
      return `<section class="p-sec"><h3>// ${esc(x.title.toLowerCase())}</h3><p><b>${esc(x.badge)}</b> · ${esc(x.year)}</p><p>${esc(x.tagline)}</p><p>${esc(x.summary)}</p>
      <ul style="margin:8px 0 0 16px">${x.features.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div style="margin-top:10px">${chips(x.stack)}</div>
      <div class="p-btns" style="margin-top:14px">${a(main, 'p-btn')}${rest.map(l => a(l, 'p-btn ghost')).join('')}</div></section>`;
    }).join('');
    return items;
  }

  function contactLinks(D) {
    const c = D.contact, tel = c.phone.replace(/[^\d+]/g, '');
    return [
      ['email', `mailto:${c.email}`, c.email],
      ['phone', `tel:${tel}`, c.phone],
      ['linkedin', c.linkedin, c.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')],
      ['github', c.github, c.github.replace(/^https?:\/\//, '')],
      ['fiverr', c.fiverr, c.fiverr.replace(/^https?:\/\/(www\.)?/, '')]
    ].map(([k, href, label]) => `<li><span>${k}</span><a href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener me"' : ''}>${esc(label)}</a></li>`).join('');
  }

  /* element id -> inner HTML */
  const slots = D => ({ pAboutSub: esc(aboutSub(D)), aboutBody: about(D), productsBody: products(D), contactLinks: contactLinks(D) });

  return { slots, esc };
})();

if (typeof module !== 'undefined') module.exports = Panels;
