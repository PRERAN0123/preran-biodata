const b=document.querySelector('.menu'),u=document.querySelector('.nav ul');
b.addEventListener('click',()=>{const o=u.classList.toggle('open');b.setAttribute('aria-expanded',o)});
document.getElementById('yr').textContent=new Date().getFullYear();
