const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'닫기':'메뉴'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='메뉴'}));
const filters=[...document.querySelectorAll('.filter')],articles=[...document.querySelectorAll('.article')];
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});let count=0;articles.forEach(a=>{a.hidden=btn.dataset.filter!=='all'&&a.dataset.category!==btn.dataset.filter;if(!a.hidden)count++});document.querySelector('#article-count').textContent='대표 기사 '+count+'건'}));
document.querySelector('#print').addEventListener('click',()=>window.print());
let beforePrint=[];
window.addEventListener('beforeprint',()=>{beforePrint=[...document.querySelectorAll('details')].map(d=>({d,open:d.open}));beforePrint.forEach(({d})=>d.open=true)});
window.addEventListener('afterprint',()=>beforePrint.forEach(({d,open})=>d.open=open));
