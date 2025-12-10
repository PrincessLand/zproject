const ham=document.getElementById('ham');

const menu=document.getElementById("menu");

ham.addEventListener('click',  () => {
    ham.classList.toggle('active');
    menu.classList.toggle('active');
})
