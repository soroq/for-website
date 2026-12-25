// Inlined by Vite on every HTML entry so the first frame uses the chosen palette.
(() => {
  const root = document.documentElement;
  const media = matchMedia("(prefers-color-scheme: dark)");
  const host = location.hostname;
  const shared = host === "soroq.dev" || host.endsWith(".soroq.dev");
  let choice;

  function apply() {
    const theme = choice || (media.matches ? "dark" : "light");
    root.dataset.theme = theme;
    if (choice) root.dataset.themeChoice = choice;
    root.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#101114" : "#ffffff");
  }

  function save(theme) {
    choice = theme;
    try {
      const scope = shared ? "; Domain=soroq.dev; Secure" : "";
      document.cookie = "soroq_theme=" + theme + "; Path=/; Max-Age=31536000; SameSite=Lax" + scope;
    } catch {
      // The switch also works for the current page with cookies blocked.
    }
    apply();
  }

  function restore() {
    try {
      choice = document.cookie.match(/(?:^|; *)soroq_theme=(light|dark)(?:;|$)/)?.[1] || choice;
    } catch {
      // With storage disabled, retain the in-memory choice or follow the device.
    }
    apply();
  }

  // Allow a local preview link to open either design without changing public URLs.
  const preview =
    ["localhost", "127.0.0.1", "[::1]"].includes(host) && new URLSearchParams(location.search).get("theme");
  if (preview === "dark" || preview === "light") {
    save(preview);
    const url = new URL(location.href);
    url.searchParams.delete("theme");
    history.replaceState(history.state, "", url);
  } else {
    restore();
  }
  media.addEventListener("change", apply);
  window.addEventListener("pageshow", restore);
  window.addEventListener("focus", restore);
  window.addEventListener("soroq:toggle-theme", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => save(next));
    } else {
      save(next);
    }
  });
})();
