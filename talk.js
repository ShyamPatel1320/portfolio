(function(){
var s=document.createElement('style');s.textContent='#talk{border:0;border-radius:20px;padding:0;width:min(520px,92vw);color:#10131A;background:#fff;box-shadow:0 30px 80px #0006}#talk::backdrop{background:#10131A99}#talk form{padding:32px;display:flex;flex-direction:column;gap:14px;font:16px/1.5 Inter,system-ui,sans-serif}#talk label{display:flex;flex-direction:column;gap:6px;font-weight:600}#talk input,#talk textarea{font:inherit;font-size:16px;font-weight:400;padding:12px;border:1px solid #10131A33;border-radius:10px;color:#10131A;background:#fff}#talk textarea{resize:vertical}#talk .x{background:none;border:0;font-size:28px;line-height:1;cursor:pointer;min-width:44px;min-height:44px;color:#10131A}#talk .send{background:#FF8A4C;color:#10131A;font:inherit;font-weight:600;border:0;cursor:pointer;min-height:50px;border-radius:10px}#talk .opt{font-weight:400;color:#4A5060}';
document.head.appendChild(s);
var d=document.createElement('dialog');d.id='talk';
d.innerHTML='<form><div style="display:flex;justify-content:space-between;align-items:start;gap:12px"><h2 style="font-size:28px;line-height:1.1;margin:0">Let\u2019s talk</h2><button type="button" class="x" aria-label="Close">&times;</button></div><p style="margin:0;color:#4A5060">Tell me a little about what you\u2019re working on. I\u2019ll reply within a day.</p><label>Name<input id="tf-name" name="name" required autocomplete="name"></label><label>Email<input id="tf-email" name="email" type="email" required autocomplete="email"></label><label><span>Company <span class="opt">(optional)</span></span><input id="tf-company" name="company" autocomplete="organization"></label><label>What are you trying to solve?<textarea id="tf-problem" name="message" required rows="4"></textarea></label><input type="hidden" name="_subject" value="New message from your portfolio"><input type="hidden" name="topic" value=""><button type="submit" class="send">Send</button><p class="st" role="status" style="margin:0;min-height:1.5em"></p></form>';
document.body.appendChild(d);
var f=d.querySelector('form'),st=d.querySelector('.st'),b=d.querySelector('.send');
function open(topic){f.topic.value=topic||'';st.textContent='';d.showModal();}
d.querySelector('.x').addEventListener('click',function(){d.close()});
d.addEventListener('click',function(e){if(e.target===d)d.close()});
document.addEventListener('click',function(e){
 var el=e.target.closest('[data-talk],a[href^="mailto:"][href*="subject="]');if(!el)return;e.preventDefault();
 var t=el.getAttribute('data-talk');if(t==null){try{t=decodeURIComponent((el.getAttribute('href').split('subject=')[1]||'').split('&')[0])}catch(_){t=''}}
 open(t);});
f.addEventListener('submit',function(e){e.preventDefault();b.disabled=true;st.textContent='Sending...';
 var data={};new FormData(f).forEach(function(v,k){data[k]=v});
 fetch('https://formsubmit.co/ajax/patelshyam7659@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
 .then(function(r){if(!r.ok)throw 0;f.reset();st.textContent='Thanks! Your message is on its way. I\u2019ll be in touch soon.'})
 .catch(function(){st.textContent='That didn\u2019t go through. Please email patelshyam7659@gmail.com instead.'})
 .then(function(){b.disabled=false});});
})();
