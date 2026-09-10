(function ($) {

    "use strict";


    // =========================================================
    // NAVBAR - DROPDOWNS
    // =========================================================

    $(document).ready(function () {

        function toggleNavbarMethod() {

            const dropdowns =
                $(".navbar .dropdown:not(.language-selector)");

            dropdowns.off("mouseover mouseout");


            if ($(window).width() > 992) {

                dropdowns.on("mouseover", function () {

                    $(".dropdown-toggle", this)
                        .trigger("click");

                });


                dropdowns.on("mouseout", function () {

                    $(".dropdown-toggle", this)
                        .trigger("click")
                        .blur();

                });

            }

        }


        toggleNavbarMethod();

        $(window).resize(toggleNavbarMethod);



        // =====================================================
        // BOTONES AL HACER SCROLL
        // =====================================================

        $(window).scroll(function () {

            if ($(this).scrollTop() > 100) {

                $(".back-to-top, .btn-wifi")
                    .fadeIn("slow");

            } else {

                $(".back-to-top, .btn-wifi")
                    .fadeOut("slow");

            }

        });



        // =====================================================
        // BOTÓN VOLVER ARRIBA
        // =====================================================

        $(".back-to-top").click(function () {

            $("html, body").animate(
                {
                    scrollTop: 0
                },
                1500,
                "easeInOutExpo"
            );

            return false;

        });



        // =====================================================
        // CARRUSEL DE TESTIMONIOS
        // =====================================================

        if (
            $(".testimonial-carousel").length &&
            typeof $.fn.owlCarousel === "function"
        ) {

            $(".testimonial-carousel").owlCarousel({

                autoplay: true,

                smartSpeed: 1500,

                margin: 30,

                dots: true,

                loop: true,

                center: true,

                responsive: {

                    0: {
                        items: 1
                    },

                    576: {
                        items: 1
                    },

                    768: {
                        items: 2
                    },

                    992: {
                        items: 3
                    }

                }

            });

        }

    });


})(jQuery);



// =========================================================
// PURE COUNTER
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    if (typeof PureCounter === "undefined") {

        console.error(
            "PureCounter no está cargado. Revisá la ruta: lib/purecounter/purecounter_vanilla.js"
        );

        return;
    }

    console.log("PureCounter cargado correctamente.");

    new PureCounter();

});


// =========================================================
// FILTRO DE CARTA
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".menu-filter");
  const products = document.querySelectorAll(".menu-product");

  if (!buttons.length || !products.length) return;

  function applyFilter(filter) {
    products.forEach(product => {
      product.style.display =
        product.dataset.category === filter ? "" : "none";
    });
  }

  buttons.forEach(button => {
    button.addEventListener("click", function () {
      buttons.forEach(btn => btn.classList.remove("active"));
      this.classList.add("active");

      applyFilter(this.dataset.filter);
    });
  });

  // Mostrar Entradas al cargar
  applyFilter("entradas");
});


document.addEventListener('DOMContentLoaded', function () {

    const offcanvasElement = document.getElementById('navbarCava');

    if (!offcanvasElement) return;

    const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasElement);

    const menuLinks = offcanvasElement.querySelectorAll(
        'a[href^="#"]'
    );

    menuLinks.forEach(function (link) {

        link.addEventListener('click', function (event) {

            const targetId = this.getAttribute('href');

            if (!targetId || targetId === '#') return;

            const target = document.querySelector(targetId);

            if (!target) return;

            /*
             * Evita el salto automático del navegador.
             */
            event.preventDefault();

            /*
             * Cerramos el menú.
             */
            offcanvas.hide();

            /*
             * Esperamos a que Bootstrap termine
             * de cerrar el offcanvas y luego hacemos scroll.
             */
            setTimeout(function () {

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                /*
                 * Actualizamos el hash sin volver al inicio.
                 */
                history.pushState(null, '', targetId);

            }, 350);

        });

    });

});




/* =========================================================
   HAMBURGER + OFFCANVAS
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const hamburger = document.getElementById("hamburger-toggle");
    const offcanvasElement = document.getElementById("navbarCava");
    const navBar = document.querySelector(".nav-bar");

    if (!hamburger || !offcanvasElement) return;

    const offcanvas =
        bootstrap.Offcanvas.getOrCreateInstance(offcanvasElement);


    /* =====================================================
       HAMBURGER → OFFCANVAS
    ===================================================== */

    hamburger.addEventListener("change", function () {

        if (hamburger.checked) {

            offcanvas.show();

        } else {

            offcanvas.hide();

        }

    });


    /* =====================================================
       OFFCANVAS ABIERTO → HAMBURGER ACTIVO
    ===================================================== */

    offcanvasElement.addEventListener(
        "show.bs.offcanvas",
        function () {

            navBar?.classList.add("menu-open");

        }
    );


    offcanvasElement.addEventListener(
        "shown.bs.offcanvas",
        function () {

            hamburger.checked = true;

        }
    );


    /* =====================================================
       OFFCANVAS CERRADO → HAMBURGER NORMAL
    ===================================================== */

    offcanvasElement.addEventListener(
        "hidden.bs.offcanvas",
        function () {

            hamburger.checked = false;
            navBar?.classList.remove("menu-open");

        }
    );

});

// =========================================================
// INDICADOR DE SCROLL EN FILTROS
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
    const filterBar = document.querySelector(".menu-filters");
    const scrollDots = document.querySelectorAll(
        ".menu-scroll-dots span"
    );

    if (!filterBar || !scrollDots.length) return;

    function updateScrollDots() {
        const maxScroll =
            filterBar.scrollWidth - filterBar.clientWidth;

        if (maxScroll <= 0) return;

        const progress = filterBar.scrollLeft / maxScroll;

        const activeIndex = Math.round(
            progress * (scrollDots.length - 1)
        );

        scrollDots.forEach((dot, index) => {
            dot.classList.toggle(
                "active",
                index === activeIndex
            );
        });
    }

    filterBar.addEventListener("scroll", updateScrollDots);

    updateScrollDots();
});
