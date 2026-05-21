const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
});

document.querySelectorAll('.fade').forEach((el)=>{
    observer.observe(el);
});

const cursor = document.querySelector('.cursor');

if(cursor){
    window.addEventListener('mousemove',(e)=>{
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
}