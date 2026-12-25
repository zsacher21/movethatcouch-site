(() => {
  document.getElementById("year").textContent = new Date().getFullYear();
  const toggle = document.getElementById("toggle");
  const nav = document.getElementById("nav");
  const narrow = matchMedia("(max-width: 59rem)");
  function menu(open) {
    toggle.hidden = !narrow.matches;
    toggle.setAttribute("aria-expanded", String(open));
    nav.hidden = narrow.matches && !open;
  }
  menu(false);
  narrow.addEventListener("change", () => menu(false));
  toggle.onclick = () => menu(nav.hidden);
  nav.onclick = () => menu(false);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && narrow.matches && !nav.hidden) {
      menu(false);
      toggle.focus();
    }
  });
  const base = new URL("https://app.movethatcouch.com/");
  // Only forward attribution; never turn incoming query strings into app commands.
  for (const [key, value] of new URLSearchParams(location.search)) {
    if (
      /^(ref|slug|utm_[a-z0-9_]+|gclid|fbclid|msclkid|ttclid|campaign|ad|pafDestination)$/i.test(
        key,
      )
    ) {
      base.searchParams.append(key, value);
    }
  }
  document.querySelector('meta[name="apple-itunes-app"]').content =
    `app-id=6759010744, app-argument=${base.href}`;
  const pkg = "com.zmplatforms.movethatcouch";
  const store = encodeURIComponent(
    "https://play.google.com/store/apps/details?id=" + pkg,
  );
  for (const link of document.querySelectorAll("[data-app]")) {
    const target = new URL(base);
    if (link.dataset.app === "provider") {
      target.searchParams.set("screen", "driver-new");
      target.searchParams.set("role", "driver");
    }
    link.href =
      /Android/i.test(navigator.userAgent) && link.dataset.app !== "web"
        ? `intent://${target.host}${target.pathname}${target.search}#Intent;scheme=https;package=${pkg};S.browser_fallback_url=${store};end`
        : target.href;
  }
})();
