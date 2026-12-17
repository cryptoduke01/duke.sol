import css from "./Theme.module.css";

const themes = ["white", "black", "brown"] as const;

// Set the palette before paint, including on pages served without React.
const script = `(() => {
  const root = document.documentElement;
  const modes = ${JSON.stringify(themes)};
  const system = matchMedia('(prefers-color-scheme: dark)');
  let selected;
  try { selected = localStorage.getItem('duke-theme'); } catch {}
  function apply() {
    const mode = modes.includes(selected) ? selected : (system.matches ? 'black' : 'white');
    root.dataset.theme = mode;
    document.querySelectorAll('[data-palette]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.palette === mode));
    });
    if (document.body) {
      const color = getComputedStyle(root).backgroundColor;
      document.querySelectorAll('meta[name=theme-color]').forEach(meta => meta.content = color);
    }
  }
  apply();
  document.addEventListener('DOMContentLoaded', apply);
  system.addEventListener('change', apply);
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-palette]');
    if (!button) return;
    selected = button.dataset.palette;
    try { localStorage.setItem('duke-theme', selected); } catch {}
    apply();
  });
})();`;

export function ThemeScript() {
  return (
    <script data-theme-script="" dangerouslySetInnerHTML={{ __html: script }} />
  );
}

export function ThemeSwitch() {
  return (
    <div className={css.switcher} role="group" aria-label="Colour theme">
      {themes.map((theme) => {
        const label = theme[0].toUpperCase() + theme.slice(1) + " theme";
        return (
          <button
            key={theme}
            type="button"
            suppressHydrationWarning
            data-palette={theme}
            title={label}
            aria-label={label}
          />
        );
      })}
    </div>
  );
}
