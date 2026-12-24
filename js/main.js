(function () {
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
  if (form && note) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      note.hidden = false;
      form.reset();
    });
  }
})();
