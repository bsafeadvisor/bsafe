/* Owner opt-out: open any page with ?notrack=1 once on a device to stop counting it; ?notrack=0 turns counting back on */
(function(){
  try{
    var m=/[?&]notrack=([01])(&|$)/.exec(location.search);
    if(m){
      if(m[1]==='1')localStorage.setItem('plausible_ignore','true');else localStorage.removeItem('plausible_ignore');
      document.addEventListener('DOMContentLoaded',function(){
        var d=document.createElement('div');
        d.setAttribute('role','status');
        d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#253551;color:#fff;padding:14px;border-radius:6px;text-align:center';
        d.textContent=m[1]==='1'?'This browser is no longer counted in analytics.':'This browser is counted in analytics again.';
        document.body.appendChild(d);
      });
    }
    if(localStorage.getItem('plausible_ignore')==='true'){window['ga-disable-G-XG48GDKY73']=true;window['ga-disable-AW-18517635503']=true}
  }catch(e){}
})();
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
  /* Google Ads secondary conversions: a tap on a call or text button */
  var c={Call:'AW-18517635503/xDzeCP3FksgdEK_j8v1E',Text:'AW-18517635503/8gpLCIDGksgdEK_j8v1E'}[n];
  if(c)gtag('event','conversion',{send_to:c,value:1.0,currency:'USD'});
});
/* A completed contact form lands on the thank-you page: record it as a lead */
if(/^\/thanks(\.html)?$/.test(location.pathname)&&document.referrer.indexOf(location.origin+'/')===0)gtag('event','generate_lead');
