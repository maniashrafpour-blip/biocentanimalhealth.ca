{const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],KEY='biocent-ca-enquiry',MAIL='mani@biocenttrading.com',S=new Set,F=$('f'),empty=F&&$('sel').innerHTML;
const load=()=>{S.clear();try{(JSON.parse(localStorage.getItem(KEY))||[]).forEach(x=>S.add(x))}catch{}};
const show=()=>{all('.p').forEach(b=>b.ariaPressed=String(S.has(b.textContent)));all('.n').forEach(n=>n.textContent=S.size?` (${S.size})`:'');if(F)S.size?$('sel').textContent=[...S].join(', '):$('sel').innerHTML=empty};
all('.p').forEach(b=>b.onclick=()=>{const x=b.textContent;S.has(x)?S.delete(x):S.add(x);try{localStorage.setItem(KEY,JSON.stringify([...S]))}catch{}show()});
addEventListener('pageshow',()=>{load();show()});load();show();
if(F){const text=()=>`Name: ${$('nm').value}\nCompany: ${$('co').value}\nEmail: ${$('em').value}\nDelivery city: ${$('ci').value}\nQuantity: ${$('qt').value}\nProducts: ${[...S].join(', ')||'-'}\n\n${$('ms').value}`;
F.onsubmit=e=>{e.preventDefault();location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Wholesale enquiry, Canada')}&body=${encodeURIComponent(text())}`;$('msg').textContent=`Your email app should open now. If it does not, use Copy enquiry and send it to ${MAIL}.`};
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText(text());$('msg').textContent=`Copied. Paste it into an email to ${MAIL}.`}catch{$('msg').textContent=`Copying is blocked here. Please email ${MAIL}.`}}}
all('[data-a]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.a;all('.sw button').forEach(s=>s.ariaPressed=String(s.dataset.a==k));all('[data-k]').forEach(c=>c.hidden=k!='all'&&!c.dataset.k.split(' ').includes(k));if(all('.tabs button').length){const v=all('.tabs button').filter(t=>!t.hidden);if(!v.some(t=>t.ariaSelected=='true'))v[0]?.click()}}));
all('[data-d]').forEach(b=>b.onclick=()=>$(b.dataset.d).showModal());all('dialog').forEach(d=>d.onclick=e=>{if(e.target==d||e.target.className=='x')d.close()});
all('.tabs button').forEach(b=>b.onclick=()=>{all('.tabs button').forEach(t=>t.ariaSelected=String(t==b));all('.pan').forEach(p=>p.hidden=p.id!=b.dataset.t)})}
