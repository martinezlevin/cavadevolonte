/* =========================================================
   RESERVAS - CAVA DE VOLONTÉ
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTOS DEL FORMULARIO
    ===================================================== */

    const form = document.getElementById("reservationForm");

    const eventoSelect = document.getElementById("evento");

    const nombreInput = document.getElementById("nombre");

    const emailInput = document.getElementById("email");

    const telefonoInput = document.getElementById("telefono");

    const personasSelect = document.getElementById("personas");

    const fechaInput = document.getElementById("fecha");

    const horarioSelect = document.getElementById("horario");

    const comentariosInput = document.getElementById("comentarios");

    const fechaHelp = document.getElementById("fechaHelp");

    const horarioHelp = document.getElementById("horarioHelp");


    /* =====================================================
       VERIFICAR QUE EXISTAN LOS ELEMENTOS
    ===================================================== */

    if (!form || !eventoSelect || !fechaInput || !horarioSelect) {

        console.warn(
            "Reservas: no se encontraron todos los elementos necesarios del formulario."
        );

        return;

    }


    /* =====================================================
       EVENTOS VIGENTES
       
       IMPORTANTE:
       Acá podés agregar, modificar o eliminar eventos.
       
       fecha  -> formato YYYY-MM-DD
       horario -> formato HH:MM
    ===================================================== */

    const eventosVigentes = [

        {
            id: "noche-vino",

            nombre: "Noche de Vinos",

            fecha: "2026-09-18",

            horario: "21:00"
        },

        {
            id: "musica-en-vivo",

            nombre: "Música en vivo",

            fecha: "2026-09-20",

            horario: "21:30"
        },

        {
            id: "cena-especial",

            nombre: "Cena especial",

            fecha: "2026-09-25",

            horario: "20:30"
        }

    ];


    /* =====================================================
       CARGAR EVENTOS EN EL SELECT
    ===================================================== */

    eventosVigentes.forEach((evento) => {

        const option = document.createElement("option");

        option.value = evento.id;

        option.textContent =
            `${evento.nombre} · ${formatearFecha(evento.fecha)} · ${evento.horario}`;

        option.dataset.fecha = evento.fecha;

        option.dataset.horario = evento.horario;

        eventoSelect.appendChild(option);

    });


    /* =====================================================
       FECHA MÍNIMA
       
       No permite seleccionar fechas anteriores a hoy.
    ===================================================== */

    const hoy = new Date();

    const año = hoy.getFullYear();

    const mes = String(hoy.getMonth() + 1).padStart(2, "0");

    const dia = String(hoy.getDate()).padStart(2, "0");

    const fechaHoy = `${año}-${mes}-${dia}`;

    fechaInput.min = fechaHoy;


    /* =====================================================
       CAMBIO DE EVENTO
    ===================================================== */

    eventoSelect.addEventListener("change", () => {

        const eventoId = eventoSelect.value;


        /* =================================================
           RESERVA GENERAL
        ================================================= */

        if (eventoId === "general") {

            fechaInput.disabled = false;

            horarioSelect.disabled = false;

            fechaInput.value = "";

            horarioSelect.value = "";

            fechaInput.classList.remove(
                "reservation-event-selected"
            );

            horarioSelect.classList.remove(
                "reservation-event-selected"
            );


            if (fechaHelp) {

                fechaHelp.textContent =
                    "Elegí la fecha de tu reserva.";

            }


            if (horarioHelp) {

                horarioHelp.textContent =
                    "Elegí el horario de tu reserva.";

            }


            return;

        }


        /* =================================================
           BUSCAR EVENTO
        ================================================= */

        const eventoSeleccionado = eventosVigentes.find(
            (evento) => evento.id === eventoId
        );


        if (!eventoSeleccionado) {

            return;

        }


        /* =================================================
           COMPLETAR FECHA
        ================================================= */

        fechaInput.value = eventoSeleccionado.fecha;

        fechaInput.disabled = true;

        fechaInput.classList.add(
            "reservation-event-selected"
        );


        /* =================================================
           COMPLETAR HORARIO
        ================================================= */

        horarioSelect.value = eventoSeleccionado.horario;

        horarioSelect.disabled = true;

        horarioSelect.classList.add(
            "reservation-event-selected"
        );


        /* =================================================
           ACTUALIZAR AYUDAS
        ================================================= */

        if (fechaHelp) {

            fechaHelp.textContent =
                `Fecha del evento: ${formatearFecha(
                    eventoSeleccionado.fecha
                )}.`;

        }


        if (horarioHelp) {

            horarioHelp.textContent =
                `Horario del evento: ${eventoSeleccionado.horario}.`;

        }

    });


    /* =====================================================
       ENVÍO DEL FORMULARIO
    ===================================================== */

    form.addEventListener("submit", (event) => {

        event.preventDefault();


        /* =================================================
           VALIDACIÓN HTML
        ================================================= */

        if (!form.checkValidity()) {

            form.reportValidity();

            return;

        }


        /* =================================================
           OBTENER VALORES
           
           IMPORTANTE:
           Fecha y horario pueden estar disabled cuando
           se selecciona un evento.
           
           Por eso NO usamos FormData para esos campos.
        ================================================= */

        const eventoId = eventoSelect.value;

        const nombre = nombreInput
            ? nombreInput.value.trim()
            : "";

        const email = emailInput
            ? emailInput.value.trim()
            : "";

        const telefono = telefonoInput
            ? telefonoInput.value.trim()
            : "";

        const personas = personasSelect
            ? personasSelect.value
            : "";

        const fecha = fechaInput.value;

        const horario = horarioSelect.value;

        const comentarios = comentariosInput
            ? comentariosInput.value.trim()
            : "";


        /* =================================================
           VALIDACIÓN DE PERSONAS
        ================================================= */

        const cantidadPersonas = Number(personas);

        if (
            !Number.isInteger(cantidadPersonas) ||
            cantidadPersonas < 1 ||
            cantidadPersonas > 19
        ) {

            alert(
                "Las reservas son para grupos de hasta 19 personas."
            );

            return;

        }


        /* =================================================
           OBTENER NOMBRE DEL EVENTO
        ================================================= */

        let nombreEvento = "Reserva general";


        if (eventoId !== "general") {

            const eventoSeleccionado = eventosVigentes.find(
                (evento) => evento.id === eventoId
            );


            if (eventoSeleccionado) {

                nombreEvento =
                    eventoSeleccionado.nombre;

            }

        }


        /* =================================================
           CONSTRUIR MENSAJE DE WHATSAPP
        ================================================= */

        let mensaje = "";

        mensaje += "Hola, Cava de Volonté. 👋";
        mensaje += "\n\n";

        mensaje += "Quiero solicitar una reserva.";
        mensaje += "\n\n";

        mensaje += `*Evento:* ${nombreEvento}`;
        mensaje += "\n";

        mensaje += `*Nombre:* ${nombre}`;
        mensaje += "\n";

        mensaje += `*Email:* ${email}`;
        mensaje += "\n";

        mensaje += `*Teléfono:* ${telefono}`;
        mensaje += "\n";

        mensaje += `*Personas:* ${cantidadPersonas}`;
        mensaje += "\n";

        mensaje += `*Fecha:* ${formatearFecha(fecha)}`;
        mensaje += "\n";

        mensaje += `*Horario:* ${horario}`;
        mensaje += "\n";


        /* =================================================
           COMENTARIOS
        ================================================= */

        if (comentarios) {

            mensaje += "\n";

            mensaje += `*Comentarios:* ${comentarios}`;

        }


        /* =================================================
           CODIFICAR MENSAJE
        ================================================= */

        const mensajeCodificado =
            encodeURIComponent(mensaje);


        /* =================================================
           WHATSAPP
        ================================================= */

        const numeroWhatsApp =
            "5493518910280";


        const whatsappURL =
            `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;


        /* =================================================
           ABRIR WHATSAPP
        ================================================= */

        window.open(
            whatsappURL,
            "_blank"
        );

    });


    /* =====================================================
       FUNCIÓN PARA FORMATEAR FECHAS
       
       YYYY-MM-DD
       ↓
       DD/MM/YYYY
    ===================================================== */

    function formatearFecha(fecha) {

        if (!fecha) {

            return "";

        }


        const partes = fecha.split("-");


        if (partes.length !== 3) {

            return fecha;

        }


        return `${partes[2]}/${partes[1]}/${partes[0]}`;

    }


    /* =====================================================
       PRESELECCIONAR EVENTO DESDE URL
       
       Ejemplo:

       reservas.html?evento=noche-vino

       Esto permite que desde un carrusel o botón de evento
       podamos llevar al usuario directamente al evento.
    ===================================================== */

    const parametros =
        new URLSearchParams(window.location.search);

    const eventoDesdeURL =
        parametros.get("evento");


    if (eventoDesdeURL) {

        const eventoExiste =
            eventosVigentes.some(
                (evento) =>
                    evento.id === eventoDesdeURL
            );


        if (eventoExiste) {

            eventoSelect.value =
                eventoDesdeURL;

            eventoSelect.dispatchEvent(
                new Event("change")
            );

        }

    }

});