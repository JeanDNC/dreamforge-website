// DreamForge Engineering — shared behavior

document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle
  var toggle = document.querySelector(".navtoggle");
  var nav = document.querySelector("nav.mainnav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
      });
    });
  }

  // Portfolio filters (only present on portfolio.html)
  var filterBtns = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".portfolio-item");
  if (filterBtns.length && items.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var cat = btn.getAttribute("data-filter");
        items.forEach(function (item) {
          if (cat === "all" || item.getAttribute("data-cat") === cat) {
            item.style.display = "";
          } else {
            item.style.display = "none";
          }
        });
      });
    });
  }

  // Quote request form (contact.html) -> builds a mailto link
  var quoteForm = document.getElementById("quoteForm");
  if (quoteForm) {
    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("qf-name").value.trim();
      var email = document.getElementById("qf-email").value.trim();
      var phone = document.getElementById("qf-phone").value.trim();
      var type = document.getElementById("qf-type").value;
      var budget = document.getElementById("qf-budget").value.trim();
      var deadline = document.getElementById("qf-deadline").value.trim();
      var details = document.getElementById("qf-details").value.trim();

      var subject = "Quote Request: " + (type || "Custom Project") + " — " + name;
      var body =
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n" +
        "Project type: " + type + "\n" +
        "Estimated budget: " + budget + "\n" +
        "Target deadline: " + deadline + "\n\n" +
        "Project details:\n" + details;

      var mailto =
        "mailto:cuongdaongoc90@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      window.location.href = mailto;
    });
  }

  // Set active nav link based on current page
  var path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav.mainnav a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });

  // Project gallery lightbox (project pages only)
  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    document.addEventListener("click", function (e) {
      var shot = e.target.closest(".fp-images .lb");
      if (shot) {
        var im = shot.querySelector("img");
        if (im) { lbImg.src = im.src; lbImg.alt = im.alt; lb.hidden = false; }
        return;
      }
      if (e.target.closest("#lightbox")) { lb.hidden = true; }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { lb.hidden = true; }
    });
  }
});
