(() => {
  let lang = localStorage.getItem("jwr-language") || "ja";
  const apply = value => {
    lang = value;
    localStorage.setItem("jwr-language", lang);
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === lang));
    document.querySelectorAll(".doc-lang").forEach(node => { node.hidden = node.dataset.lang !== lang; });
  };
  document.querySelectorAll(".lang-btn").forEach(btn => btn.addEventListener("click", () => apply(btn.dataset.lang)));
  fetch("../version.json", {cache:"no-store"})
    .then(r => r.ok ? r.json() : null)
    .then(v => document.querySelectorAll("[data-version]").forEach(node => node.textContent = v?.version ? `JWR v${v.version}` : "JWR"))
    .catch(() => {});
  apply(lang);
})();
