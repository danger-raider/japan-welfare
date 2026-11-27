(function () {
  'use strict';
  if (location.protocol !== 'https:' || location.hostname !== 'japan-welfare.itworldit.com' || window.__jwrGA4) return;
  window.__jwrGA4 = true;
  var id = 'G-S37EXNCQCR', key = 'jwr.analytics.consent.v1', started = false, choice = null;
  var copy = {
    ja: ['アクセス解析','サイトの利用状況や流入元を把握するため、任意の Google Analytics Cookie の使用を許可できます。閲覧情報は Google に送信されます。広告目的の設定は無効にしています。','許可する','拒否する','アクセス解析の設定','Google のプライバシーポリシー'],
    en: ['Analytics','Allow optional Google Analytics cookies to help us understand visits, traffic sources and site usage. Analytics data is sent to Google. Advertising settings are disabled.','Allow analytics','Decline','Analytics settings','Google Privacy Policy'],
    uk: ['Аналітика','Дозвольте необов’язкові cookies Google Analytics для аналізу відвідувань, джерел трафіку та використання сайту. Дані аналітики передаються Google. Рекламні налаштування вимкнено.','Дозволити аналітику','Відхилити','Налаштування аналітики','Політика конфіденційності Google']
  };
  try { choice = localStorage.getItem(key); } catch (_) {}
  if (choice !== 'yes' && choice !== 'no') choice = null;
  function remember(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
  }
  function start() {
    if (started || choice !== 'yes') return;
    started = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    var g = window.gtag;
    g('consent', 'default', {analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    g('consent', 'update', {analytics_storage:'granted'});
    g('js', new Date());
    var url = new URL(location.origin + location.pathname);
    var query = new URLSearchParams(location.search);
    ['utm_source','utm_medium','utm_campaign'].forEach(function (name) {
      var value = query.get(name);
      if (value && /^[a-zA-Z0-9_-]{1,64}$/.test(value)) url.searchParams.set(name, value);
    });
    var ref = '';
    try { if (document.referrer) ref = new URL(document.referrer).origin + '/'; } catch (_) {}
    g('config', id, {allow_google_signals:false, allow_ad_personalization_signals:false, cookie_domain:location.hostname, cookie_expires:7776000, cookie_update:false, page_location:url.href, page_referrer:ref});
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  function decline() {
    remember('no');
    window['ga-disable-' + id] = true;
    if (started) {
      document.cookie.split(';').forEach(function (part) {
        var name = part.split('=')[0].trim();
        if (name === '_ga' || name.indexOf('_ga_') === 0) {
          var value = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
          document.cookie = value;
          document.cookie = value + '; Domain=' + location.hostname;
        }
      });
      location.reload();
    }
  }
  function mount() {
    var panel = document.createElement('section'), message = document.createElement('p');
    var title = document.createElement('strong'), yes = document.createElement('button'), no = document.createElement('button');
    var settings = document.createElement('button'), link = document.createElement('a'), actions = document.createElement('div');
    panel.id = 'jwr-ga4-consent';
    panel.style.cssText = 'position:fixed;bottom:12px;left:12px;right:12px;max-width:600px;margin:auto;z-index:99999;background:#fff;color:#183047;border:1px solid #c5d4e0;border-radius:12px;padding:16px;box-shadow:0 6px 24px #0003;font:14px/1.5 system-ui,sans-serif;box-sizing:border-box;';
    message.style.margin = '8px 0';
    actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;';
    [yes,no,settings].forEach(function (b) { b.type='button'; b.style.cssText='padding:8px 12px;border:1px solid #346181;border-radius:6px;background:white;color:#173c5b;font:inherit;cursor:pointer;'; });
    settings.setAttribute('aria-controls',panel.id);
    link.href='https://policies.google.com/privacy'; link.target='_blank'; link.rel='noopener noreferrer';
    link.style.color='#175e93';
    actions.appendChild(yes); actions.appendChild(no); actions.appendChild(link);
    panel.appendChild(title); panel.appendChild(message); panel.appendChild(actions);
    document.body.appendChild(panel);
    (document.querySelector('.footer-legal') || document.querySelector('footer') || document.body).appendChild(settings);
    function refresh() {
      var lang = document.documentElement.lang || 'ja';
      try { lang = localStorage.getItem('jwr-language') || lang; } catch (_) {}
      var t = copy[lang.toLowerCase().split('-')[0]] || copy.en;
      panel.setAttribute('aria-label',t[0]);
      title.textContent=t[0]; message.textContent=t[1]; yes.textContent=t[2]; no.textContent=t[3]; settings.textContent=t[4]; link.textContent=t[5];
    }
    function show(value) { panel.hidden=!value; settings.setAttribute('aria-expanded',String(value)); }
    yes.onclick=function(){remember('yes');show(false);start();};
    no.onclick=function(){show(false);decline();};
    settings.onclick=function(){refresh();show(panel.hidden);if(!panel.hidden)yes.focus();};
    show(choice===null);
    refresh();
    new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    if(choice==='yes')start();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
}());
