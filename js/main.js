document.querySelectorAll(".jd-has-dropdown").forEach((filter) => {
  const btn = filter.querySelector(".jd-filter-btn");

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".jd-has-dropdown").forEach((f) => {
      if (f !== filter) f.classList.remove("jd-open");
    });
    filter.classList.toggle("jd-open");
  });
});

document.addEventListener("click", () => {
  document
    .querySelectorAll(".jd-has-dropdown")
    .forEach((f) => f.classList.remove("jd-open"));
});

$(document).ready(function () {
  var mainSlider = $(".jd-image-slider");
  var thumbSlider = $(".jd-thumb-slider");

  mainSlider.owlCarousel({
    items: 1,
    loop: false,
    nav: true,
    dots: false,
    navText: [
      '<i class="fa-solid fa-chevron-left"></i>',
      '<i class="fa-solid fa-chevron-right"></i>',
    ],
    smartSpeed: 600,
  });

  thumbSlider.owlCarousel({
    items: 4,
    margin: 10,
    nav: false,
    dots: false,
  });

  // Thumbnail click → change main image
  $(".jd-thumb-item").click(function () {
    var index = $(this).parent().index();
    mainSlider.trigger("to.owl.carousel", [index, 300]);

    $(".jd-thumb-item").removeClass("active-thumb");
    $(this).addClass("active-thumb");
  });

  // Sync active thumbnail on slide change
  mainSlider.on("changed.owl.carousel", function (event) {
    var index = event.item.index;
    $(".jd-thumb-item").removeClass("active-thumb");
    $(".jd-thumb-item").eq(index).addClass("active-thumb");
  });
});

$(document).ready(function () {
  const body = document.body;
  const backdrop = document.querySelector(".jd-dropdown-backdrop");

  // Active range: 300px to 991px
  const mediaQuery = window.matchMedia(
    "(max-width: 991px) and (min-width: 300px)"
  );

  function closeAllDropdowns() {
    document
      .querySelectorAll(".jd-dropdown")
      .forEach((d) => (d.style.display = "none"));
    body.classList.remove("jd-scroll-lock");
    backdrop.style.display = "none";
  }

  function bindDropdownEvents() {
    document.querySelectorAll(".jd-has-dropdown").forEach((wrapper) => {
      const btn = wrapper.querySelector(".jd-filter-btn");
      const dropdown = wrapper.querySelector(".jd-dropdown");

      btn.onclick = (e) => {
        if (!mediaQuery.matches) return;

        e.stopPropagation();
        closeAllDropdowns();

        dropdown.style.display = "block";

        const btnRect = btn.getBoundingClientRect();
        const dropRect = dropdown.getBoundingClientRect();

        let left = btnRect.left + btnRect.width / 2 - dropRect.width / 2;

        const maxLeft = window.innerWidth - dropRect.width - 8;
        left = Math.min(maxLeft, Math.max(8, left));

        dropdown.style.top = btnRect.bottom + 8 + "px";
        dropdown.style.left = left + "px";

        body.classList.add("jd-scroll-lock");
        backdrop.style.display = "block";
      };
    });
  }

  // Initial bind
  if (mediaQuery.matches) {
    bindDropdownEvents();
  }

  // Screen resize handling
  mediaQuery.addEventListener("change", (e) => {
    closeAllDropdowns();

    if (e.matches) {
      bindDropdownEvents();
    }
  });

  backdrop.addEventListener("click", closeAllDropdowns);
  window.addEventListener("resize", closeAllDropdowns);
});

$(document).ready(function () {
  $(".jd-card-slider").owlCarousel({
    loop: false,
    margin: 20,
    nav: true,
    dots:true,
    navText: [
      '<i class="fa-solid fa-chevron-left"></i>',
      '<i class="fa-solid fa-chevron-right"></i>',
    ],
    dots: true,
    autoplay: false,
    responsive: {
      0: { items: 1 },
      600: { items: 2 },
      992: { items: 3 },
      1200: { items: 4 },
    },
  });
});


$(document).ready(function () {
  $(".llok-card-slider").owlCarousel({
    loop: false,
    margin: 15,
    nav: true,
    navText: [
      '<i class="fa-solid fa-chevron-left"></i>',
      '<i class="fa-solid fa-chevron-right"></i>',
    ],
    dots: true,
    autoplay: false,
    responsive: {
      0: { items: 1 },
      600: { items: 2 },
      992: { items: 3 },
      1200: { items: 4 },
    },
  });
});
