(function(){
  var form=document.getElementById('rdv-form');
  if(!form) return;
  var MAIL='pacifiqueniyokwizera77@gmail.com';  // endpoint FormSubmit (adresse activee)
  var CONTACT='contact@paxinternationaltravel.com';
  var dateEl=document.getElementById('f-date');
  var d=new Date(); d.setDate(d.getDate()+1);
  var iso=function(x){return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');};
  dateEl.min=iso(d);
  function fr(v){var p=v.split('-');return p[2]+'/'+p[1]+'/'+p[0];}
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var g=function(id){return document.getElementById(id).value.trim();};
    var nom=g('f-nom'),tel=g('f-tel'),serv=g('f-service'),date=g('f-date'),heure=g('f-heure'),msg=g('f-msg'),mail=g('f-mail');
    var servFr=PAXI18N.fr(document.getElementById('f-service')),heureFr=PAXI18N.fr(document.getElementById('f-heure'));
    var err=document.getElementById('f-erreur'),ok=document.getElementById('f-ok'),btn=document.getElementById('f-submit');
    ok.textContent='';
    if(!nom||!tel||!serv||!date||!heure){err.textContent=PAXI18N.msg('req');return;}
    if(new Date(date+'T12:00:00').getDay()===0){err.textContent=PAXI18N.msg('sun');return;}
    err.textContent='';
    var quand=fr(date)+' à '+heureFr+' (heure de Bujumbura)';
    var subject='Demande de rendez-vous - '+servFr+' - '+nom;
    var payload={
      _subject:subject,_template:'table',
      'Nom':nom,'Téléphone':tel,'Service':servFr,'Rendez-vous souhaité':quand,
      'Précisions':msg||'-','E-mail du client':mail||'-'
    };
    if(mail){payload._replyto=mail;}
    btn.disabled=true; btn.textContent=PAXI18N.msg('sending');
    var done=false;
    function fallback(){
      if(done)return; done=true;
      var txt='Bonjour Pax International,\nje souhaite prendre rendez-vous.\n\nNom : '+nom+'\nTéléphone : '+tel+'\nService : '+servFr+'\nDate : '+quand+(msg?'\nPrécisions : '+msg:'')+(mail?'\nE-mail : '+mail:'')+'\n\nMerci de me confirmer le rendez-vous.';
      ok.textContent=PAXI18N.msg('fb')+' ';
      var w=document.createElement('a');w.className='btn btn-navy';w.style.cssText='margin:10px 10px 0 0;display:inline-flex';w.textContent=PAXI18N.msg('fbwa');
      w.href='https://wa.me/33745334470?text='+encodeURIComponent(txt);w.target='_blank';w.rel='noopener';
      var m=document.createElement('a');m.className='btn';m.style.cssText='margin:10px 0 0;display:inline-flex;border-color:var(--navy);color:var(--navy)';m.textContent=PAXI18N.msg('fbml');
      m.href='mailto:'+CONTACT+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(txt);
      ok.appendChild(document.createElement('br'));ok.appendChild(w);ok.appendChild(m);
      btn.disabled=false;btn.textContent=PAXI18N.msg('send');
    }
    var ctrl=('AbortController' in window)?new AbortController():null;
    var timer=setTimeout(function(){if(ctrl)ctrl.abort();fallback();},12000);
    fetch('https://formsubmit.co/ajax/'+MAIL,{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(payload),
      signal:ctrl?ctrl.signal:undefined
    }).then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};});})
    .then(function(res){
      if(done)return;
      if(!res.ok||String(res.j.success)==='false'){throw new Error('echec');}
      done=true;clearTimeout(timer);
      form.reset();
      ok.textContent=PAXI18N.msg('ok');
      btn.disabled=false;btn.textContent=PAXI18N.msg('send');
    }).catch(function(){clearTimeout(timer);fallback();});
  });
})();
