// Elementos del DOM
const btnContacto = document.getElementById('btn-contacto');
const btnCurso = document.getElementById('btn-curso');
const btnMenu = document.getElementById('btn-menu');
const btnCreador = document.getElementById('btn-creador');
const menuDesplegable = document.getElementById('menu-desplegable');
const btnSalir = document.getElementById('btn-salir');
const btnReportar = document.getElementById('btn-reportar');
const btnAyuda = document.getElementById('btn-ayuda');
const modalContacto = document.getElementById('modal-contacto');
const modalCurso = document.getElementById('modal-curso');
const modalCreador = document.getElementById('modal-creador');
const cerrarModales = document.getElementsByClassName('cerrar');
const btnInscribirse = document.querySelector('.btn-inscribirse');

// Mostrar/ocultar menú desplegable
btnMenu.addEventListener('click', function() {
    if (menuDesplegable.style.display === 'block') {
        menuDesplegable.style.display = 'none';
    } else {
        menuDesplegable.style.display = 'block';
    }
});

// Cerrar menú al hacer clic fuera de él
window.addEventListener('click', function(event) {
    if (!event.target.matches('#btn-menu') && !event.target.closest('#menu-desplegable')) {
        menuDesplegable.style.display = 'none';
    }
});

// Funcionalidad del botón Salir
btnSalir.addEventListener('click', function() {
    if (confirm('¿Estás seguro de que quieres salir de la página?')) {
        window.close(); // Esto no funciona en todos los navegadores por seguridad
        // Alternativa: redirigir a una página en blanco o al cierre de pestaña
        // window.location.href = 'about:blank';
        alert('Para salir de la página, puedes cerrar la pestaña o ventana del navegador.');
    }
});

// Funcionalidad del botón Reportar
btnReportar.addEventListener('click', function() {
    alert('Gracias por reportar. Ing- carlos mejorará, es importante para mejorar nuestra página.');
    // Aquí podrías agregar un formulario de reporte o redirigir a una página de contacto
});

// Funcionalidad del botón Ayuda
btnAyuda.addEventListener('click', function() {
    alert('Para solicitar ayuda, por favor contactame a mi correo  de soporte en: vargasmorenocarlosaxel181@gmail.com');
});

// Mostrar modal de Contacto
btnContacto.addEventListener('click', function() {
    modalContacto.style.display = 'block';
});

// Mostrar modal de Curso
btnCur
document.addEventListener('DOMContentLoaded', function() {
    // REEMPLAZA ESTE LINK CON TU USUARIO DE INSTAGRAM
    const instagramLink = "https://www.instagram.com/tu_usuario_de_instagram/";
    
    const instagramBtn = document.getElementById('instagramBtn');
    
    instagramBtn.addEventListener('click', function() {
        window.open(instagramLink, '_blank');
    });
});