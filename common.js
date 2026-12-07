// Mobile menu, shared by every page
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

menuToggle.addEventListener("click", function () {
    const open = navMenu.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", open);
    menuToggle.querySelector("i").className = open ? "fas fa-xmark" : "fas fa-bars";
});

// ---- Extra features: scroll progress, back-to-top, counters ----
(function () {
    var bar = document.getElementById("progressBar"), top = document.getElementById("toTop");
    if (!bar) { bar = document.createElement("div"); bar.id = "progressBar"; document.body.appendChild(bar); }
    if (!top) { top = document.createElement("button"); top.id = "toTop"; top.setAttribute("aria-label", "Back to top");
        top.innerHTML = '<i class="fas fa-arrow-up"></i>'; document.body.appendChild(top); }
    window.addEventListener("scroll", function () {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? window.scrollY / h * 100 : 0) + "%";
        top.classList.toggle("show", window.scrollY > 300);
    });
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    var counters = document.querySelectorAll(".count");
    if (counters.length && "IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) {
                if (!e.isIntersecting) return;
                var el = e.target, t = +el.dataset.target, n = 0;
                var id = setInterval(function () { n++; el.textContent = n; if (n >= t) clearInterval(id); }, 90);
                io.unobserve(el);
            });
        }, { threshold: .5 });
        counters.forEach(function (c) { io.observe(c); });
    }
})();
