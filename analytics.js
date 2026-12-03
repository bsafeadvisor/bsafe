window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
plausible.init();
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('js',new Date());
gtag('consent','default',{ad_personalization:'denied'});
gtag('set','allow_ad_personalization_signals',false);
gtag('config','G-XG48GDKY73',{allow_google_signals:false,allow_ad_personalization_signals:false});
gtag('config','AW-18517635503',{allow_ad_personalization_signals:false});
document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
  if(!a)return;
  var h=a.getAttribute('href')||'',n=null;
  if(h.indexOf('tel:')===0)n='Call';
  else if(h.indexOf('sms:')===0)n='Text';
  else if(h.indexOf('mailto:')===0)n='Email';
  else if(/^\/?contact(\.html)?(#|\?|$)/.test(h))n='Message Click';
  if(n){if(window.plausible)window.plausible(n);gtag('event',n.toLowerCase().replace(/ /g,'_'));}
});
