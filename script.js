document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Inicializar Animaciones AOS al hacer scroll
    AOS.init({ 
        once: true,
        offset: 100
    });

    // 2. Inicializar Carrusel Swiper de la Galería
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: { 
            el: ".swiper-pagination", 
            clickable: true 
        },
        navigation: { 
            nextEl: ".swiper-button-next", 
            prevEl: ".swiper-button-prev" 
        },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });

    // 3. Inicializar Calendario de Reservas (Flatpickr)
    flatpickr("#fecha-hora", {
        enableTime: true,
        dateFormat: "Y-m-d H:i",
        minDate: "today",
        minTime: "10:00", 
        maxTime: "18:00", 
        locale: "es",     
        disable: [
            function(date) {
                // Deshabilita los lunes (1) en el calendario
                return (date.getDay() === 1);
            }
        ]
    });

    // 4. Lógica de envío del formulario
    const formulario = document.getElementById('formulario-reserva');
    
    if(formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            // Simulación de envío exitoso
            alert('¡Gracias! Tu solicitud de reserva ha sido enviada. Nos pondremos en contacto contigo pronto para confirmarla.');
            this.reset(); 
        });
    }
});