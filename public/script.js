const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');

if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open navigation');
  }));
}

const year=document.getElementById('year');
if(year) year.textContent=String(new Date().getFullYear());

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion && 'IntersectionObserver' in window){
  document.body.classList.add('motion-ready');
  const revealTargets=document.querySelectorAll(
    '.section-heading,.about-content,.experience-card,.project-card,.campaign-grid figure,.campaign-metrics>div,.capability,.venture-panel,.credential-card,.contact-inner>h2'
  );
  revealTargets.forEach((element,index)=>{
    element.classList.add('reveal');
    element.style.transitionDelay=`${Math.min(index%4,3)*70}ms`;
  });
  const observer=new IntersectionObserver((entries,activeObserver)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        activeObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(element=>observer.observe(element));
}

const navLinks=[...document.querySelectorAll('.nav a[href^="#"]')];
const sections=navLinks.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver' in window && sections.length){
  const sectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navLinks.forEach(link=>{
          const active=link.getAttribute('href')===`#${entry.target.id}`;
          if(active) link.setAttribute('aria-current','location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  },{rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section=>sectionObserver.observe(section));
}
