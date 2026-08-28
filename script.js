lucide.createIcons();
  const modal=document.getElementById('modal');
  function openModal(){modal.classList.add('active');document.body.style.overflow='hidden'}
  function closeModal(){modal.classList.remove('active');document.body.style.overflow=''}
  function closeModalOutside(e){if(e.target===modal)closeModal()}
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
  const html=document.documentElement,ti=document.getElementById('themeIcon');
  document.getElementById('themeToggle').addEventListener('click',()=>{html.classList.toggle('dark');html.classList.toggle('light');ti.setAttribute('data-lucide',html.classList.contains('dark')?'sun':'moon');lucide.createIcons()});
  const mm=document.getElementById('mobMenu');
  document.getElementById('mobBtn').addEventListener('click',()=>mm.classList.add('open'));
  document.getElementById('mobClose').addEventListener('click',()=>mm.classList.remove('open'));
  function closeMob(){mm.classList.remove('open')}
  document.querySelectorAll('.ml').forEach(l=>l.addEventListener('click',closeMob));
  const nb=document.getElementById('navbar');window.addEventListener('scroll',()=>{nb.style.borderColor=scrollY>30?'var(--nav-border)':'transparent'});
  document.querySelectorAll('.ros').forEach(el=>{new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('iv')}),{threshold:.1,rootMargin:'0px 0px -40px 0px'}).observe(el)});
  document.querySelectorAll('[data-count]').forEach(el=>{new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){const t=+x.target.dataset.count;let c=0;const i=Math.ceil(t/25);const s=setInterval(()=>{c+=i;if(c>=t){c=t;clearInterval(s)}x.target.textContent=c},50);e.unobserve(x.target)}}),{threshold:.5}).observe(el)});
  document.getElementById('contactForm').addEventListener('submit',function(e){e.preventDefault();this.style.display='none';document.getElementById('successMsg').classList.remove('hidden');lucide.createIcons()});
