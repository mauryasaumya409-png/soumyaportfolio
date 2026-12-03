// Dark / Light Theme
function toggleTheme(){
  document.body.classList.toggle('light');
  let btn = document.querySelector('.theme-btn');
  btn.innerText = document.body.classList.contains('light') ? '☀️' : '🌙';
}

// Mobile Menu
function toggleMenu(){
  document.getElementById('navLinks').classList.toggle('show');
}

// Project Filter
function filterProject(type){
  let projects = document.querySelectorAll('.project');
  projects.forEach(p => {
    if(type === 'all' || p.classList.contains(type)){
      p.style.display = 'block';
    } else {
      p.style.display = 'none';
    }
  });
}

// Contact Form
function sendMsg(e){
  e.preventDefault();
  let name = document.getElementById('nameInput').value;
  document.getElementById('msgDone').innerText = "Thank you " + name + "! Your message has been sent ✅";
  e.target.reset();
}

// Typing Effect
let texts = ["Computer Science Student", "Web Developer", "Frontend Developer", "CSE Student"];
let i = 0, j = 0, isDeleting = false;
let typingEl = document.querySelector('.typing');
function typeEffect(){
  let current = texts[i];
  if(isDeleting){
    j--;
  } else {
    j++;
  }
  typingEl.innerText = current.substring(0, j);
  if(!isDeleting && j === current.length){
    isDeleting = true;
    setTimeout(typeEffect, 1500);
    return;
  }
  if(isDeleting && j === 0){
    isDeleting = false;
    i = (i + 1) % texts.length;
  }
  setTimeout(typeEffect, isDeleting ? 50 : 100);
}
typeEffect();

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  });
});

console.log("Akanksha Singh Portfolio Loaded ✅");