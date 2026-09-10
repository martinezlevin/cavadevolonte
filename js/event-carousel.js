document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================
       DATOS DE LOS EVENTOS
    ========================================================= */

    const slides = [

        {
            category: "EVENTO PRIVADO",

            title: "Noches que inspiran",

            description:
                "Una experiencia pensada para compartir, celebrar y disfrutar de cada momento en un ambiente único.",

            button: "Reservar ahora",

            buttonLink: "reservas.html",

            modalDescription:
                "Una propuesta pensada para celebrar momentos especiales en un ambiente único, combinando gastronomía, atención y una atmósfera cuidadosamente diseñada.",

            modalItems: [
                "Gastronomía personalizada",
                "Ambientación especial",
                "Música y entretenimiento",
                "Atención personalizada"
            ]

        },


        {
            category: "CELEBRACIONES",

            title: "Momentos para recordar",

            description:
                "Celebrá tus ocasiones especiales con una propuesta gastronómica, música y una atmósfera cuidadosamente diseñada.",

            button: "Consultar fecha",

            buttonLink: "reservas.html",

            modalDescription:
                "Creamos el ambiente ideal para cumpleaños, aniversarios y celebraciones especiales, cuidando cada detalle para que solo tengas que disfrutar.",

            modalItems: [
                "Espacio para celebraciones",
                "Propuesta gastronómica",
                "Ambientación",
                "Atención personalizada"
            ]

        },


        {
            category: "EVENTOS PRIVADOS",

            title: "Una experiencia a tu medida",

            description:
                "Diseñamos cada detalle para que tu evento refleje tu estilo y se convierta en un momento verdaderamente especial.",

            button: "Ver opciones",

            buttonLink: "cotizacion.html",

            modalDescription:
                "Si estás pensando en un evento privado, podemos adaptar la experiencia a tus necesidades, cantidad de invitados y estilo de celebración.",

            modalItems: [
                "Propuesta personalizada",
                "Menú adaptado al evento",
                "Ambientación",
                "Coordinación del encuentro"
            ]

        },


        {
            category: "MÚSICA EN VIVO",

            title: "Donde la noche cobra vida",

            description:
                "Música en vivo, gastronomía y una atmósfera íntima se encuentran para crear una velada inolvidable.",

            button: "Conocer eventos",

            buttonLink: "reservas.html",

            modalDescription:
                "Una noche para disfrutar de buena gastronomía, música en vivo y la esencia de Cava de Volonté en un ambiente especial.",

            modalItems: [
                "Música en vivo",
                "Propuesta gastronómica",
                "Coctelería",
                "Ambiente exclusivo"
            ]

        },


        {
            category: "EXPERIENCIAS",

            title: "Compartir es parte de la experiencia",

            description:
                "Un espacio pensado para disfrutar junto a quienes más querés, con sabores, encuentros y momentos únicos.",

            button: "Reservar fecha",

            buttonLink: "reservas.html",

            modalDescription:
                "Una experiencia creada para compartir. Un encuentro donde la gastronomía y el ambiente se convierten en parte de la celebración.",

            modalItems: [
                "Experiencia gastronómica",
                "Ambiente cálido",
                "Opciones para compartir",
                "Atención personalizada"
            ]

        },


        {
            category: "EVENTOS EXCLUSIVOS",

            title: "Tu celebración, nuestra dedicación",

            description:
                "Cada encuentro es una oportunidad para crear algo especial, cuidando cada detalle desde el primer momento.",

            button: "Consultar",

            buttonLink: "cotizacion.html",

            modalDescription:
                "Para eventos que buscan algo diferente. Trabajamos cada detalle para crear una experiencia acorde a la ocasión y a quienes forman parte de ella.",

            modalItems: [
                "Planificación personalizada",
                "Gastronomía",
                "Ambientación",
                "Atención exclusiva"
            ]

        }

    ];


    /* =========================================================
       ELEMENTOS DEL CAROUSEL
    ========================================================= */

    const heroImages =
        document.querySelectorAll('.event-carousel .hero-image');

    const thumbnails =
        document.querySelectorAll('.event-carousel .thumbnail');

    const currentSlide =
        document.getElementById('currentSlide');

    const totalSlides =
        document.getElementById('totalSlides');

    const heroCategory =
        document.getElementById('heroCategory');

    const heroTitle =
        document.getElementById('heroTitle');

    const heroDescription =
        document.getElementById('heroDescription');

    const heroButton =
        document.getElementById('heroButton');

    const heroSecondary =
        document.getElementById('heroSecondary');


    /* =========================================================
       ELEMENTOS DEL MODAL
    ========================================================= */

    const modalElement =
        document.getElementById('eventInfoModal');

    const modalCategory =
        document.getElementById('modalCategory');

    const modalTitle =
        document.getElementById('eventInfoModalLabel');

    const modalDescription =
        document.getElementById('modalDescription');

    const modalItems =
        document.getElementById('modalItems');

    const modalPrimaryButton =
        document.getElementById('modalPrimaryButton');


    /* =========================================================
       BOOTSTRAP MODAL
    ========================================================= */

    const eventModal =
        new bootstrap.Modal(modalElement);


    /* =========================================================
       CONFIGURACIÓN
    ========================================================= */

    const slideDuration = 6000;

    let currentIndex = 0;

    let autoplay = null;


    /* =========================================================
       TOTAL DE SLIDES
    ========================================================= */

    totalSlides.textContent =
        String(slides.length).padStart(2, '0');


    /* =========================================================
       CAMBIAR SLIDE
    ========================================================= */

    function changeSlide(index) {

        if (index < 0) {
            index = slides.length - 1;
        }

        if (index >= slides.length) {
            index = 0;
        }

        currentIndex = index;


        /* =========================
           IMÁGENES
        ========================= */

        heroImages.forEach((image, i) => {

            image.classList.toggle(
                'active',
                i === index
            );

        });


        /* =========================
           MINIATURAS
        ========================= */

        thumbnails.forEach((thumbnail, i) => {

            thumbnail.classList.toggle(
                'active',
                i === index
            );

        });


        /* =========================
           DATOS
        ========================= */

        const slide = slides[index];


        heroCategory.textContent =
            slide.category;

        heroTitle.textContent =
            slide.title;

        heroDescription.textContent =
            slide.description;

        heroButton.textContent =
            slide.button;

        heroButton.href =
            slide.buttonLink;


        /* =========================
           BOTÓN INFORMACIÓN
        ========================= */

        heroSecondary.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg"
                 width="24"
                 height="24"
                 viewBox="0 0 24 24"
                 fill="none"
                 stroke="#C9A66B"
                 stroke-width="2"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 aria-hidden="true">

                <circle cx="12" cy="12" r="10"></circle>

                <path d="M12 16v-4"></path>

                <path d="M12 8h.01"></path>

            </svg>
        `;


        heroSecondary.setAttribute(
            'aria-label',
            `Información sobre ${slide.title}`
        );


        /* =========================
           CONTADOR
        ========================= */

        currentSlide.textContent =
            String(index + 1).padStart(2, '0');


        /* =========================
           ANIMACIÓN DEL CONTENIDO
        ========================= */

        const content =
            document.querySelector(
                '.event-carousel .hero-content'
            );

        content.style.animation = 'none';

        content.offsetHeight;

        content.style.animation =
            'eventContentIn 0.8s ease both';


        /* =========================
           MOBILE
        ========================= */

        if (window.innerWidth <= 768) {

            const activeThumbnail =
                thumbnails[index];

            activeThumbnail.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });

        }

    }


    /* =========================================================
       ABRIR MODAL
    ========================================================= */

    heroSecondary.addEventListener('click', (event) => {

        event.preventDefault();

        const slide =
            slides[currentIndex];


        /* =========================
           INFORMACIÓN
        ========================= */

        modalCategory.textContent =
            slide.category;

        modalTitle.textContent =
            slide.title;

        modalDescription.textContent =
            slide.modalDescription;


        /* =========================
           LISTA
        ========================= */

        modalItems.innerHTML = '';


        slide.modalItems.forEach(item => {

            const li =
                document.createElement('li');

            li.textContent = item;

            modalItems.appendChild(li);

        });


        /* =========================
           BOTÓN DEL MODAL
        ========================= */

        modalPrimaryButton.textContent =
            slide.button;

        modalPrimaryButton.href =
            slide.buttonLink;


        /* =========================
           MOSTRAR MODAL
        ========================= */

        eventModal.show();

    });


    /* =========================================================
       AUTOPLAY
    ========================================================= */

    function startAutoplay() {

        clearInterval(autoplay);

        autoplay = setInterval(() => {

            changeSlide(
                currentIndex + 1
            );

        }, slideDuration);

    }


    /* =========================================================
       THUMBNAILS
    ========================================================= */

    thumbnails.forEach(thumbnail => {

        thumbnail.addEventListener('click', () => {

            const index =
                Number(thumbnail.dataset.index);

            changeSlide(index);

            startAutoplay();

        });

    });


    /* =========================================================
       INICIALIZAR
    ========================================================= */

    changeSlide(0);

    startAutoplay();

});