const io = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.05 });
document.documentElement.classList.add('js');
document.querySelectorAll('.reveal').forEach((s) => io.observe(s));
new bootstrap.ScrollSpy(document.body, { target: '#side', rootMargin: '0px 0px -60%' });
document.querySelectorAll('#side .nav-link').forEach((a) => a.addEventListener('click', () => bootstrap.Offcanvas.getInstance('#side')?.hide()));
