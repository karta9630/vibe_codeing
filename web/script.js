// Theme toggle and simple interactions
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function setTheme(dark){
  if(dark){
    root.classList.add('dark');
    themeToggle.textContent = '☀️';
    localStorage.setItem('theme','dark');
  } else {
    root.classList.remove('dark');
    themeToggle.textContent = '🌙';
    localStorage.setItem('theme','light');
  }
}

// initialize theme
setTheme(localStorage.getItem('theme') === 'dark');

themeToggle.addEventListener('click', ()=>{
  setTheme(root.classList.contains('dark') ? false : true);
});

// animate skill bars when in view
const fills = document.querySelectorAll('.bar-fill');
function animateSkills(){
  fills.forEach(f=>{
    const lvl = f.getAttribute('data-level') || 60;
    f.style.width = lvl + '%';
  });
}

// intersection observer for performance
const obs = new IntersectionObserver((entries, o)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      animateSkills();
      o.disconnect();
    }
  });
},{threshold:0.2});

const skillsSection = document.getElementById('skills');
if(skillsSection) obs.observe(skillsSection);

// simple contact form handler (no backend) - just prevents default and shows a message
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
if(form){
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    formMsg.textContent = `感謝，${name}，訊息已送出（範例，無後端）`;
    form.reset();
  });
}
