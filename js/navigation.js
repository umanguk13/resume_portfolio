const menu = document.querySelector('#menu1');
const toggle = document.querySelector('[aria-controls="menu1"]');
const compact = matchMedia('(max-width: 64rem)');

function setMenu(open) {
  toggle.hidden = !compact.matches;
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = compact.matches && !open;
}

setMenu(false);
compact.addEventListener('change', () => {
  const inMenu = menu.contains(document.activeElement);
  const onToggle = document.activeElement === toggle;
  setMenu(false);
  if (compact.matches && inMenu) toggle.focus();
  if (!compact.matches && onToggle) menu.querySelector('a').focus();
});
toggle.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
function closeOutside(event) {
  if (!event.target.closest('.site')) setMenu(false);
}
document.addEventListener('focusin', closeOutside);
document.addEventListener('click', closeOutside);
window.addEventListener('pageshow', () => setMenu(false));

if (document.getElementById('chapterintroduction')) {
  const links = [...menu.querySelectorAll('a')];
  const sections = [...document.querySelectorAll('main > [id^="chapter"]')];
  const pages = new Map(sections.map(section => [section.id.slice(7), section]));
  pages.set('home', pages.get('introduction'));
  pages.set('projects', pages.get('portfolio'));
  for (const group of document.querySelectorAll('.group[id]')) {
    pages.set(group.id.replace(/^chapter/, ''), group);
  }
  pages.set('credentials', pages.get('education'));
  pages.set('hackathon', pages.get('hackathons'));
  pages.set('project', pages.get('portfolio'));
  const url = new URL(location.href);
  const legacy = pages.get(url.searchParams.get('page'));
  if (!url.hash && legacy) {
    url.searchParams.delete('page');
    url.hash = legacy.id;
    history.replaceState(null, '', url);
    legacy.scrollIntoView();
  }

  function updateSection() {
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 110) active = section;
    }
    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      active = pages.get('contact');
    }
    const id = active.id;
    for (const link of links) {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', updateSection, { passive: true });
  window.addEventListener('resize', updateSection);
  window.addEventListener('pageshow', updateSection);
  updateSection();
}

for (const button of document.querySelectorAll('#chaptercontact button[aria-controls]')) {
  const status = document.getElementById(button.getAttribute('aria-controls'));
  const link = button.parentElement.querySelector('a');
  const value = link.getAttribute('href').split(':')[1];
  button.hidden = false;
  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = link.protocol === 'mailto:' ? 'Email copied.' : 'Number copied.';
    } catch {
      status.textContent = 'Select and copy manually.';
    }
  });
}
