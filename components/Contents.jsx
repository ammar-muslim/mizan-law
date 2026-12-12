export default function Contents({ items, title = 'فهرس الصفحة' }) {
  return (
    <nav className="hair-t pt-5">
      <p className="label mb-4">{title}</p>
      <ol className="grid gap-x-12 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="group flex items-baseline gap-3 text-[13px] text-ink/72 transition-colors hover:text-copper">
              <span className="font-mono text-[10px] text-copper/70">{String(i + 1).padStart(2, '0')}</span>
              <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-copper/40">{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
