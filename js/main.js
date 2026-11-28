document.getElementById('year').textContent = new Date().getFullYear();

document.addEventListener("DOMContentLoaded", () => {
    const whatsappLink = document.getElementById("whatsappLink");

    const telefono = "523315263990";
    const mensaje = "Me gustaría solicitar una cotización";

    whatsappLink.href = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
});

document.addEventListener("DOMContentLoaded", () => {

    // Dirección de HERCOR
    const direccion = "HERCOR.PUBLICIDAD ,CORTE LASER Y LETREROS NEON, GUADALAJARA, JALISCO, MEXICO";

    // Obtener contenedor del mapa
    const mapa = document.getElementById("googleMap");

    // Crear iframe de Google Maps
    const iframe = document.createElement("iframe");

    iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(direccion)}&output=embed`;

    iframe.width = "100%";
    iframe.height = "400";
    iframe.style.border = "0";
    iframe.loading = "lazy";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "no-referrer-when-downgrade";

    mapa.appendChild(iframe);

    // Crear enlace para obtener indicaciones
    const directionsLink = document.getElementById("directionsLink");

    directionsLink.href =
        `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(direccion)}`;

});