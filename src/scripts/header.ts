export function initHeader(): void {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle') as HTMLButtonElement | null;
  const menu = document.getElementById('mobile-menu');
  if (!header) return;

  const onScroll = () => header.toggleAttribute('data-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMenu = (open: boolean) => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
    header.toggleAttribute('data-menu-open', open);
  };
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu?.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a, button[data-open-modal]')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (m) => {
    if (m.matches) setMenu(false);
  });

  // Active section highlighting.
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  const map = new Map<string, HTMLAnchorElement[]>();
  links.forEach((a) => {
    const id = a.getAttribute('href')?.split('#')[1];
    if (id) map.set(id, [...(map.get(id) ?? []), a]);
  });
  const setActive = (id: string) => {
    links.forEach((a) => a.removeAttribute('aria-current'));
    map.get(id)?.forEach((a) => a.setAttribute('aria-current', 'true'));
  };
  const sections = [...map.keys()]
    .map((id) => document.getElementById(id))
    .filter((s): s is HTMLElement => !!s);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  const visible = new Set<string>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) =>
        en.isIntersecting ? visible.add(en.target.id) : visible.delete(en.target.id),
      );
      const current = sections.find((s) => visible.has(s.id));
      if (current) setActive(current.id);
    },
    { rootMargin: '-35% 0px -55% 0px' },
  );
  sections.forEach((s) => io.observe(s));
}
