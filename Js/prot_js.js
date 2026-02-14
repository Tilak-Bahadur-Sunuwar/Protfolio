var typed = new Typed(".typing", {
    strings:["Data Analyst","Power BI Developer","SQL Enthusiast"],
    typeSpeed:80,
    backSpeed:50,
    loop:true
});

function toggleMenu(){
    const menu = document.getElementById('mobileMenu');
    const btn = document.querySelector('.menu-btn');
    const cancel = document.getElementById('cancelBtn');
    menu.classList.toggle('active');
    btn.classList.toggle('active');
    cancel.classList.toggle('show');
}

function closeMenu(){
    const menu = document.getElementById('mobileMenu');
    const btn = document.querySelector('.menu-btn');
    const cancel = document.getElementById('cancelBtn');
    menu.classList.remove('active');
    btn.classList.remove('active');
    cancel.classList.remove('show');
}

function openModal(img){
    document.getElementById("imageModal").classList.add("active");
    document.getElementById("modalImg").src = img.src;
}

function closeModal(){
    document.getElementById("imageModal").classList.remove("active");
}

document.getElementById("imageModal").addEventListener("click",function(e){
    if(e.target.id === "imageModal"){
        closeModal();
    }
});