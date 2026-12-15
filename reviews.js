/* Community Crumb ratings and "Made it?" reviews.
   New reviews are saved with approved = false and only show after Shauna approves them. */
(function(){
var SB="https://yhcinsqiqernsqussjgb.supabase.co";
var KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InloY2luc3FpcWVybnNxdXNzamdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA2MDI1NTEsImV4cCI6MjEwNjE3ODU1MX0.KhEHnji9eIQ21YyrpkH0_PPDAaQBC-HHiIVIgUYdnGM";
var H={apikey:KEY,Authorization:"Bearer "+KEY};
var PHOTO=SB+"/storage/v1/object/public/crumb-review-photos/";

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function stars(avg,size){var w=Math.max(0,Math.min(5,avg||0))/5*100;
  return '<span class="cr-stars" style="font-size:'+(size||18)+'px" aria-label="'+(avg?avg.toFixed(1):0)+' out of 5 stars"><span class="cr-s-bg">★★★★★</span><span class="cr-s-fg" style="width:'+w+'%">★★★★★</span></span>'}

/* All approved reviews, or one recipe's */
function load(slug){
  var q=SB+"/rest/v1/crumb_reviews_public?select=recipe,stars,version,name,town,note,photo_path,created_at&order=created_at.desc";
  if(slug) q+="&recipe=eq."+encodeURIComponent(slug);
  return fetch(q,{headers:H}).then(function(r){return r.ok?r.json():[]}).catch(function(){return []});
}
function summarize(rows){var by={};rows.forEach(function(r){var s=by[r.recipe]||(by[r.recipe]={n:0,sum:0,c:[0,0,0,0,0,0]});s.n++;s.sum+=r.stars;s.c[r.stars]++});
  Object.keys(by).forEach(function(k){by[k].avg=by[k].sum/by[k].n});return by}

/* Recipe page: summary at top + reviews + form */
function mountRecipe(opt){
  var top=document.getElementById(opt.summaryId), list=document.getElementById(opt.listId), form=document.getElementById(opt.formId);
  load(opt.slug).then(function(rows){
    var s=summarize(rows)[opt.slug];
    if(top) top.innerHTML = s ? '<a href="#reviews" class="cr-sum">'+stars(s.avg,22)+' <b>'+s.avg.toFixed(1)+'</b> · '+s.n+' '+(s.n==1?'rating':'ratings')+'</a>'
                             : '<a href="#reviews" class="cr-sum">'+stars(0,22)+' Be the first to rate it</a>';
    if(!list) return;
    if(!s){list.innerHTML='<p class="cr-empty">No reviews yet. Made it? Tell us how it went below.</p>';return}
    var bars='';for(var i=5;i>=1;i--){var p=Math.round(s.c[i]/s.n*100);bars+='<div class="cr-bar"><span>'+i+' ★</span><i><b style="width:'+p+'%"></b></i><span>'+s.c[i]+'</span></div>'}
    var vf='<div class="cr-vf"><button class="on" data-v="">All</button>'+opt.versions.map(function(v){return '<button data-v="'+esc(v)+'">'+esc(v)+'</button>'}).join('')+'</div>';
    list.innerHTML='<div class="cr-head"><div class="cr-big">'+s.avg.toFixed(1)+'</div><div>'+stars(s.avg,26)+'<div>'+s.n+' '+(s.n==1?'rating':'ratings')+'</div></div><div class="cr-bars">'+bars+'</div></div>'+vf+'<div class="cr-items"></div>';
    function draw(v){list.querySelector('.cr-items').innerHTML=rows.filter(function(r){return !v||r.version===v}).map(function(r){
      return '<div class="cr-item">'+stars(r.stars,17)+(r.version?' <span class="cr-ver">Made: '+esc(r.version)+'</span>':'')+
      (r.note?'<p>'+esc(r.note)+'</p>':'')+(r.photo_path?'<img loading="lazy" src="'+PHOTO+esc(r.photo_path)+'" alt="Reader photo">':'')+
      '<div class="cr-by">'+esc(r.name||'A neighbor')+(r.town?', '+esc(r.town):'')+' · '+new Date(r.created_at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})+'</div></div>'}).join('')||'<p class="cr-empty">No reviews for this version yet.</p>'}
    draw('');
    list.querySelectorAll('.cr-vf button').forEach(function(b){b.onclick=function(){list.querySelectorAll('.cr-vf button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');draw(b.dataset.v)}});
  });
  if(form) buildForm(form,opt);
}

function buildForm(el,opt){
  el.innerHTML='<form class="cr-form" novalidate>'+
   '<p class="cr-q">How many stars?</p><div class="cr-pick" role="radiogroup">'+[1,2,3,4,5].map(function(n){return '<button type="button" data-n="'+n+'" aria-label="'+n+' star'+(n>1?'s':'')+'">★</button>'}).join('')+'</div>'+
   '<label>Which version did you make?<select name="version"><option value="">Pick one</option>'+opt.versions.map(function(v){return '<option>'+esc(v)+'</option>'}).join('')+'</select></label>'+
   '<label>How did it go? Any changes you made?<textarea name="note" maxlength="1200" rows="4" placeholder="Example: Made the steamer for the grandkids and used oat milk. Big hit."></textarea></label>'+
   '<div class="cr-two"><label>First name (optional)<input name="name" maxlength="40"></label><label>Town (optional)<input name="town" maxlength="40" placeholder="Eden, Huntsville…"></label></div>'+
   '<label>Add a photo of yours (optional)<input type="file" name="photo" accept="image/*"></label>'+
   '<input name="website" tabindex="-1" autocomplete="off" class="cr-hp" aria-hidden="true">'+
   '<button class="btn" type="submit">Send my review</button><p class="cr-msg" aria-live="polite"></p>'+
   '<p class="cr-fine">Reviews show after we read them, usually within a day. Please don\'t include phone numbers or addresses.</p></form>';
  var f=el.querySelector('form'), n=0, msg=f.querySelector('.cr-msg');
  f.querySelectorAll('.cr-pick button').forEach(function(b){b.onclick=function(){n=+b.dataset.n;f.querySelectorAll('.cr-pick button').forEach(function(x){x.classList.toggle('on',+x.dataset.n<=n)})}});
  f.onsubmit=function(e){e.preventDefault();
    if(f.website.value) return;
    if(!n){msg.textContent='Please pick 1 to 5 stars.';return}
    var key='cr-done-'+opt.slug; try{if(localStorage.getItem(key)){msg.textContent='Thanks! We already have your review for this one.';return}}catch(_){}
    var btn=f.querySelector('button[type=submit]');btn.disabled=true;msg.textContent='Sending…';
    var file=f.photo.files[0], up=Promise.resolve(null);
    if(file){ if(file.size>6*1024*1024){msg.textContent='That photo is over 6 MB. Try a smaller one.';btn.disabled=false;return}
      var ext=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z]/g,'').slice(0,5)||'jpg';
      var path=opt.slug+'/'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+'.'+ext;
      up=fetch(SB+'/storage/v1/object/crumb-review-photos/'+path,{method:'POST',headers:Object.assign({'Content-Type':file.type||'image/jpeg','x-upsert':'false'},H),body:file})
        .then(function(r){return r.ok?path:null}).catch(function(){return null});
    }
    up.then(function(photo){
      return fetch(SB+'/rest/v1/crumb_reviews',{method:'POST',headers:Object.assign({'Content-Type':'application/json',Prefer:'return=minimal'},H),
        body:JSON.stringify({recipe:opt.slug,stars:n,version:f.version.value||null,note:f.note.value.trim()||null,name:f.name.value.trim()||null,town:f.town.value.trim()||null,photo_path:photo})});
    }).then(function(r){
      if(!r.ok) throw 0;
      try{localStorage.setItem(key,'1')}catch(_){}
      f.innerHTML='<p class="cr-thanks">Thank you! 🎄 Your review is in. It will show here once we\'ve read it.</p>';
    }).catch(function(){btn.disabled=false;msg.textContent='Sorry, that didn\'t go through. Please try again in a minute.'});
  };
}

window.CrumbReviews={load:load,summarize:summarize,stars:stars,mountRecipe:mountRecipe};
})();
