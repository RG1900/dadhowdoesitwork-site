(function(){
  if(location.pathname.indexOf('/he/')!==0) return;
  document.documentElement.lang='he';
  document.documentElement.dir='rtl';
  document.title='הדף לא נמצא | אבא, איך זה עובד?';
  var main=document.getElementById('main');
  if(main){main.innerHTML='<h1>הדף הזה לא נמצא.</h1><p>אפשר לחזור ל<a href="/he/">דף הבית</a> או לעבור ל<a href="/he/episodes/">כל הפרקים</a>.</p>';}
  var nav=document.querySelector('nav');
  if(nav){nav.innerHTML='<a href="/he/" class="home">ראשי</a><a href="/he/episodes/">פרקים</a><a href="/he/youtube/">YouTube</a><a href="/he/guides/">מדריכים</a><a href="/he/about/">אודות וקשר</a>';}
  var brand=document.querySelector('a.brand');
  if(brand){brand.href='/he/';brand.setAttribute('aria-label','אבא, איך זה עובד? דף הבית');}
  var sw=document.querySelector('a.lang');
  if(sw){sw.href='/';sw.setAttribute('hreflang','en');sw.setAttribute('lang','en');sw.textContent='English';}
  var bs=document.querySelector('a.brand span'); if(bs){bs.textContent='אבא, איך זה עובד?';}
  var ft=document.querySelector('footer .wrap'); if(ft){ft.innerHTML="<div><b>אבא, איך זה עובד?</b> · פודקאסט מדע וטכנולוגיה בעברית לילדים סקרנים ולהורים שלהם.</div>\n<div>האזינו: <a href=\"https://open.spotify.com/show/2OVbRcjHeyexqGNLyLUo8W\" target=\"_blank\" rel=\"noopener\">Spotify<span class=\"sr\"> (נפתח בכרטיסייה חדשה)</span></a> · <a href=\"https://podcasts.apple.com/il/podcast/id1870061767\" target=\"_blank\" rel=\"noopener\">Apple Podcasts<span class=\"sr\"> (נפתח בכרטיסייה חדשה)</span></a> · <a href=\"https://pod.link/1870061767\" target=\"_blank\" rel=\"noopener\">כל האפליקציות<span class=\"sr\"> (נפתח בכרטיסייה חדשה)</span></a> · <a href=\"https://anchor.fm/s/10cbe80cc/podcast/rss\" target=\"_blank\" rel=\"noopener\">RSS<span class=\"sr\"> (נפתח בכרטיסייה חדשה)</span></a></div>\n<div>באנגלית: <a href=\"/\" lang=\"en\" hreflang=\"en\" dir=\"ltr\">Dad, How Does It Work?</a> · <a lang=\"en\" href=\"https://open.spotify.com/show/4z5BtKPgtJx0JR47kEjqJi\" target=\"_blank\" rel=\"noopener\">Spotify<span class=\"sr\"> (נפתח בכרטיסייה חדשה)</span></a> · <a lang=\"en\" href=\"https://www.youtube.com/@DadHowDoesItWork\" target=\"_blank\" rel=\"noopener\">YouTube<span class=\"sr\"> (נפתח בכרטיסייה חדשה)</span></a> · <a lang=\"en\" href=\"https://www.instagram.com/dadhowdoesitwork/\" target=\"_blank\" rel=\"noopener\">Instagram<span class=\"sr\"> (נפתח בכרטיסייה חדשה)</span></a></div>\n<div>הורים יכולים לכתוב לנו: <a href=\"mailto:dadhowdoesitwork@mail.grokbot.com\">dadhowdoesitwork@mail.grokbot.com</a>. באתר אין עוגיות, אין מעקב ואין פרסומות, והוא לא אוסף שום מידע.</div>\n<div>© 2026 Roey Granot</div>";}
})();
