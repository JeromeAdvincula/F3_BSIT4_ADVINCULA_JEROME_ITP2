// Smooth scrolling for in-page links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const href=a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      const el=document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
    }
  });
});

// Simple contact form handler (non-sending) — shows a confirmation message
const form=document.getElementById('contactForm');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const msg=document.getElementById('formMessage');
    msg.hidden=false;
    msg.textContent='Thanks — your message was noted (this demo does not send emails).';
    form.reset();
  });
}
