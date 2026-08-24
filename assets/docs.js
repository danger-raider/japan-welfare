(() => {
  const BUILD_VERSION = "2.2.4";
  const FONT_SCALES=[0.90,1.00,1.125,1.25,1.40];
  const CHROME={
    ja:{navDashboard:"ダッシュボード",navData:"データ",navMethod:"方法論",navGlossary:"用語集",navHistory:"更新履歴",navStudio:"スタジオ ↗",footerData:"データについて",footerMethod:"方法論",footerTerms:"用語集",footerHistory:"更新履歴",notOfficial:"厚生労働省、e-Stat、日本政府の公式サイトではありません。"},
    en:{navDashboard:"Dashboard",navData:"Data",navMethod:"Methodology",navGlossary:"Glossary",navHistory:"History",navStudio:"Studio ↗",footerData:"About the data",footerMethod:"Methodology",footerTerms:"Glossary",footerHistory:"Update history",notOfficial:"Not affiliated with MHLW, e-Stat or the Government of Japan."},
    uk:{navDashboard:"Dashboard",navData:"Дані",navMethod:"Методологія",navGlossary:"Глосарій",navHistory:"Історія",navStudio:"Студія ↗",footerData:"Про дані",footerMethod:"Методологія",footerTerms:"Глосарій",footerHistory:"Історія оновлень",notOfficial:"Не є офіційним ресурсом MHLW, e-Stat або уряду Японії."}
  };
  let lang = localStorage.getItem("jwr-language") || "ja";
  let fontScaleIndex=Number(localStorage.getItem("jwr-font-scale-index")??1);
  if(!Number.isInteger(fontScaleIndex)||fontScaleIndex<0||fontScaleIndex>=FONT_SCALES.length)fontScaleIndex=1;
  const applyFontScale=()=>{
    document.documentElement.style.setProperty("--font-scale",FONT_SCALES[fontScaleIndex]);
    document.documentElement.dataset.fontScale=String(fontScaleIndex);
    const down=document.getElementById("fontDecrease"),up=document.getElementById("fontIncrease"),reset=document.getElementById("fontReset");
    if(down)down.disabled=fontScaleIndex===0;if(up)up.disabled=fontScaleIndex===FONT_SCALES.length-1;if(reset)reset.classList.toggle("active",fontScaleIndex===1);
    localStorage.setItem("jwr-font-scale-index",String(fontScaleIndex));
  };
  const apply = value => {
    lang = value; localStorage.setItem("jwr-language", lang); document.documentElement.lang = lang;
    document.querySelectorAll(".lang-pill").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === lang));
    document.querySelectorAll(".doc-lang").forEach(node => { node.hidden = node.dataset.lang !== lang; });
    document.querySelectorAll("[data-i18n]").forEach(node=>{const value=CHROME[lang]?.[node.dataset.i18n];if(value)node.textContent=value;});
  };
  document.querySelectorAll(".lang-pill").forEach(btn => btn.addEventListener("click", () => apply(btn.dataset.lang)));
  document.getElementById("fontDecrease")?.addEventListener("click",()=>{if(fontScaleIndex>0)fontScaleIndex--;applyFontScale();});
  document.getElementById("fontIncrease")?.addEventListener("click",()=>{if(fontScaleIndex<FONT_SCALES.length-1)fontScaleIndex++;applyFontScale();});
  document.getElementById("fontReset")?.addEventListener("click",()=>{fontScaleIndex=1;applyFontScale();});
  fetch("../version.json", {cache:"no-store"}).then(r => r.ok ? r.json() : null).then(v => {
    const version = v?.version && v.version !== "unknown" ? v.version : BUILD_VERSION;
    document.querySelectorAll("[data-version]").forEach(node => node.textContent = `JWR v${version}`);
  }).catch(() => document.querySelectorAll("[data-version]").forEach(node => node.textContent = `JWR v${BUILD_VERSION}`));
  applyFontScale(); apply(lang);
})();
