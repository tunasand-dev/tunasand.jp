/* トップのページの線のアイコン（24の格子、塗りなし） */
export const TOP_ICONS = {
  doc: '<path d="M7 3h7l4 4v14H7z M14 3v4h4 M10 12h6 M10 16h6"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',
  form: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6 M9 13h6 M9 17h3"/>',
  card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18 M7 15h4"/>',
  cap: '<path d="M2 9l10-4 10 4-10 4z M6 11v5c2 2 10 2 12 0v-5"/>',
  site: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18 M7 12h6 M7 16h10"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16 M8 3v4 M16 3v4"/>',
  ai: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  code: '<path d="M8 8l-4 4 4 4 M16 8l4 4-4 4 M13 5l-2 14"/>',
  plug: '<path d="M9 3v5 M15 3v5 M6 8h12v3a6 6 0 0 1-12 0z M12 17v4"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6 M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9 M18 12v3 M21 12v3"/>',
  bill: '<path d="M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21z M10 8h4 M10 12h4"/>',
  wall: '<path d="M3 5h18v14H3z M3 9.7h18 M3 14.3h18 M9 5v4.7 M15 5v4.7 M6 9.7v4.6 M12 9.7v4.6 M18 9.7v4.6 M9 14.3V19 M15 14.3V19"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18 M12 3c5 5 5 13 0 18 M12 3c-5 5-5 13 0 18"/>',
  box: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5 8-4.5 M12 12v9"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  list: '<path d="M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 21h4"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/>',
} as const;

export type TopIcon = keyof typeof TOP_ICONS;
