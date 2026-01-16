window.onscroll = function() {
    const nav = document.querySelector('.nav-container');
    if (window.scrollY > 50) {
        nav.style.borderBottom = "1.5px solid #d4af37";
        nav.style.height = "60px"; // K-t-sghor chwiya fach t-scroller bach t-3ti blassa l-content
    } else {
        nav.style.borderBottom = "0.5px solid rgba(255, 255, 255, 0.1)";
        nav.style.height = "70px";
    }
};


