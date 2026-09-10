/* =========================================================
COTIZACIONES - CAVA DE VOLONTÉ
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


const form = document.getElementById("quotationForm");

const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const telefonoInput = document.getElementById("telefono");
const tipoEventoSelect = document.getElementById("tipoEvento");
const personasInput = document.getElementById("personas");
const fechaInput = document.getElementById("fecha");
const horarioSelect = document.getElementById("horario");
const presupuestoSelect = document.getElementById("presupuesto");
const serviciosSelect = document.getElementById("servicios");
const comentariosInput = document.getElementById("comentarios");


/* =====================================================
   VALIDACIÓN INICIAL
===================================================== */

if (!form) {
    console.warn(
        "Cotizaciones: no se encontró el formulario #quotationForm."
    );

    return;
}


/* =====================================================
   FECHA MÍNIMA
   No permite seleccionar fechas anteriores a hoy
===================================================== */

const hoy = new Date();

const año = hoy.getFullYear();

const mes = String(
    hoy.getMonth() + 1
).padStart(2, "0");

const dia = String(
    hoy.getDate()
).padStart(2, "0");

const fechaHoy = `${año}-${mes}-${dia}`;

if (fechaInput) {
    fechaInput.min = fechaHoy;
}


/* =====================================================
   SUBMIT DEL FORMULARIO
===================================================== */

form.addEventListener("submit", (event) => {

    event.preventDefault();


    /* ================================================
       VALIDACIÓN HTML
    ================================================ */

    if (!form.checkValidity()) {

        form.reportValidity();

        return;
    }


    /* ================================================
       OBTENER DATOS
    ================================================ */

    const nombre = nombreInput
        ? nombreInput.value.trim()
        : "";

    const email = emailInput
        ? emailInput.value.trim()
        : "";

    const telefono = telefonoInput
        ? telefonoInput.value.trim()
        : "";

    const tipoEvento = tipoEventoSelect
        ? tipoEventoSelect.value
        : "";

    const tipoEventoTexto = tipoEventoSelect &&
        tipoEventoSelect.selectedIndex >= 0
        ? tipoEventoSelect.options[
            tipoEventoSelect.selectedIndex
        ].text
        : "";

    const personas = personasInput
        ? personasInput.value.trim()
        : "";

    const fecha = fechaInput
        ? fechaInput.value
        : "";

    const horario = horarioSelect
        ? horarioSelect.value
        : "";

    const presupuesto = presupuestoSelect
        ? presupuestoSelect.value
        : "";

    const presupuestoTexto = presupuestoSelect &&
        presupuestoSelect.selectedIndex >= 0
        ? presupuestoSelect.options[
            presupuestoSelect.selectedIndex
        ].text
        : "";

    const servicios = serviciosSelect
        ? serviciosSelect.value
        : "";

    const serviciosTexto = serviciosSelect &&
        serviciosSelect.selectedIndex >= 0
        ? serviciosSelect.options[
            serviciosSelect.selectedIndex
        ].text
        : "";

    const comentarios = comentariosInput
        ? comentariosInput.value.trim()
        : "";


    /* ================================================
       VALIDAR CANTIDAD DE PERSONAS
    ================================================ */

    const cantidadPersonas = Number(personas);

    if (
        !Number.isInteger(cantidadPersonas) ||
        cantidadPersonas < 20
    ) {

        alert(
            "Las cotizaciones de eventos privados son para grupos de 20 personas o más."
        );

        if (personasInput) {
            personasInput.focus();
        }

        return;
    }


    /* ================================================
       FORMATEAR FECHA
    ================================================ */

    const fechaFormateada = formatearFecha(fecha);


    /* ================================================
       ARMAR MENSAJE
    ================================================ */

    let mensaje = "";

    mensaje += "Hola, Cava de Volonté. 👋";

    mensaje += "\n\n";

    mensaje += "Quiero solicitar una cotización para un evento privado.";

    mensaje += "\n\n";

    mensaje += `*Tipo de evento:* ${tipoEventoTexto}`;

    mensaje += "\n";

    mensaje += `*Cantidad de invitados:* ${cantidadPersonas}`;

    mensaje += "\n";

    mensaje += `*Fecha:* ${fechaFormateada}`;

    mensaje += "\n";

    mensaje += `*Horario:* ${horario}`;

    mensaje += "\n";

    if (presupuesto) {

        mensaje += `*Presupuesto aproximado:* ${presupuestoTexto}`;

        mensaje += "\n";
    }

    if (servicios) {

        mensaje += `*Servicios de interés:* ${serviciosTexto}`;

        mensaje += "\n";
    }


    mensaje += "\n";

    mensaje += "*Datos de contacto:*";

    mensaje += "\n";

    mensaje += `*Nombre:* ${nombre}`;

    mensaje += "\n";

    mensaje += `*Email:* ${email}`;

    mensaje += "\n";

    mensaje += `*Teléfono:* ${telefono}`;


    /* ================================================
       COMENTARIOS
    ================================================ */

    if (comentarios) {

        mensaje += "\n\n";

        mensaje += "*Comentarios sobre el evento:*";

        mensaje += "\n";

        mensaje += comentarios;
    }


    /* ================================================
       WHATSAPP
    ================================================ */

    const numeroWhatsApp = "5493518910280";

    const mensajeCodificado = encodeURIComponent(
        mensaje
    );

    const whatsappURL =
        `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;


    /* ================================================
       ABRIR WHATSAPP
    ================================================ */

    window.open(
        whatsappURL,
        "_blank"
    );

});


/* =====================================================
   FUNCIONES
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


});
