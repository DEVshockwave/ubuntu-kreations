const navLists = document.querySelector(".nav_lists") 
const navButton = document.querySelector(".nav_button")
navButton.addEventListener('click', (e)=>{
  navLists.classList.toggle('Open')
})
const closeNavListBtn = document.querySelector('.close--nav_lists')

closeNavListBtn.addEventListener('click', ()=>{
  navLists.classList.remove('Open')
})
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.45});

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

const facebookBtn = document.querySelector('.facebook_image');
facebookBtn.addEventListener('click', ()=>{
  window.open('https://facebook.com', target ='_blank')
})

const twitterBtn = document.querySelector('.twitter_image');
twitterBtn.addEventListener('click', ()=>{
  window.open('https://twitter.com', target ='_blank')
})

const instaBtn = document.querySelector('.instagram_image');
instaBtn.addEventListener('click', ()=>{
  window.open('https://instagram.com', target ='_blank')
})