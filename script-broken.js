// JavaScript con problemas de accesibilidad - VERSIÓN ROTA
// Variables globales
let diapositivaActual = 0;
let totalDiapositivas = 3;
let valoracionSeleccionada = '';

// PROBLEMA: Función de menú sin gestión de estado ARIA
function toggleMenu() {
    const nav = document.getElementById('navigation');
    
    if (nav.classList.contains('nav-hidden')) {
        nav.classList.remove('nav-hidden');
        nav.classList.add('nav-visible');
        // PROBLEMA: No se actualiza aria-expanded
        // PROBLEMA: No hay gestión de foco
    } else {
        nav.classList.remove('nav-visible');
        nav.classList.add('nav-hidden');
        // PROBLEMA: No se actualiza aria-expanded
    }
}

// Funciones de navegación (placeholder)
function goTo(pagina) {
    console.log('Navegando a:', pagina);
    alert(`Navegando a la página ${pagina}`);
}

// PROBLEMA: Función de búsqueda sin accesibilidad
function searchMovies() {
    const searchInput = document.querySelector('input[type="text"]');
    const terminoBusqueda = searchInput ? searchInput.value : '';
    console.log('Buscando:', terminoBusqueda);
    alert(`Buscando: "${terminoBusqueda}"`);
}

// PROBLEMA: Dropdown sin ARIA, sin navegación por teclado
function toggleDropdown() {
    const dropdown = document.getElementById('rating-dropdown');
    
    if (dropdown.classList.contains('show')) {
        dropdown.classList.remove('show');
        // PROBLEMA: No se actualiza aria-expanded
    } else {
        dropdown.classList.add('show');
        // PROBLEMA: No se actualiza aria-expanded
        // PROBLEMA: No hay gestión de foco
    }
}

function selectRating(valoracion) {
    valoracionSeleccionada = valoracion;
    const trigger = document.querySelector('.dropdown-trigger');
    const dropdown = document.getElementById('rating-dropdown');
    
    // Actualizar texto del trigger
    if (trigger) {
        const textoValoracion = valoracion.toUpperCase();
        trigger.textContent = textoValoracion + ' ▼';
    }
    
    // Cerrar dropdown
    dropdown.classList.remove('show');
    // PROBLEMA: No se actualiza aria-expanded
    
    console.log('Valoración seleccionada:', valoracion);
}

// PROBLEMA: Función de tarjetas sin navegación por teclado
function selectMovie(movieId) {
    console.log('Película seleccionada:', movieId);
    
    // Obtener detalles de películas
    const titulosPeliculas = {
        'movie1': 'La Aventura Comienza',
        'movie2': 'Comedia Central',
        'movie3': 'Reina del Drama'
    };
    
    const descripcionesPeliculas = {
        'movie1': 'Únete a nuestros héroes en una aventura épica a través de tierras místicas llenas de peligro y maravilla.',
        'movie2': 'Una comedia que te hará reír a carcajadas que te mantendrá entretenido de principio a fin.',
        'movie3': 'Un viaje emocional a través de las complejidades de las relaciones humanas y el crecimiento personal.'
    };
    
    // Mostrar modal con detalles de película
    showMovieModal(titulosPeliculas[movieId], descripcionesPeliculas[movieId]);
}

function watchMovie(movieId) {
    console.log('Viendo película:', movieId);
    alert(`Iniciando reproducción de ${movieId}`);
}

// PROBLEMA: Modal sin role dialog, sin gestión de foco
function showMovieModal(titulo, descripcion) {
    const modal = document.getElementById('movie-modal');
    const modalTitulo = document.getElementById('modal-title');
    const modalDescripcion = document.getElementById('modal-description');
    
    if (modal && modalTitulo && modalDescripcion) {
        modalTitulo.textContent = titulo;
        modalDescripcion.textContent = descripcion;
        modal.classList.add('show');
        
        // PROBLEMA: No se actualiza aria-hidden
        // PROBLEMA: No hay trampa de foco
        // PROBLEMA: No hay gestión de foco
        
        // Deshabilitar scroll en el body
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('movie-modal');
    
    if (modal) {
        modal.classList.remove('show');
        
        // PROBLEMA: No se actualiza aria-hidden
        // PROBLEMA: No se restaura el foco al elemento que abrió el modal
        
        // Restaurar scroll en el body
        document.body.style.overflow = '';
    }
}

function playMovie() {
    console.log('Reproduciendo película...');
    alert('¡Reproducción de película iniciada!');
    closeModal();
}

function addToWatchlist() {
    console.log('Agregando a lista de reproducción...');
    alert('¡Película agregada a tu lista de reproducción!');
    closeModal();
}

// PROBLEMA: Carrusel sin ARIA, sin anuncios para lectores de pantalla
function moveCarousel(direccion) {
    const diapositivas = document.querySelectorAll('.carousel-slide');
    const indicadores = document.querySelectorAll('.indicator');
    
    // Remover clase active de diapositiva e indicador actual
    diapositivas[diapositivaActual].classList.remove('active');
    indicadores[diapositivaActual].classList.remove('active');
    
    // Actualizar diapositiva actual
    diapositivaActual += direccion;
    
    if (diapositivaActual >= totalDiapositivas) {
        diapositivaActual = 0;
    } else if (diapositivaActual < 0) {
        diapositivaActual = totalDiapositivas - 1;
    }
    
    // Agregar clase active a nueva diapositiva e indicador
    diapositivas[diapositivaActual].classList.add('active');
    indicadores[diapositivaActual].classList.add('active');
    
    // PROBLEMA: No se actualizan atributos ARIA
    // PROBLEMA: No hay anuncios para lectores de pantalla
}

function goToSlide(indicesDiapositiva) {
    const diapositivas = document.querySelectorAll('.carousel-slide');
    const indicadores = document.querySelectorAll('.indicator');
    
    // Remover clase active de diapositiva e indicador actual
    diapositivas[diapositivaActual].classList.remove('active');
    indicadores[diapositivaActual].classList.remove('active');
    
    // Actualizar diapositiva actual
    diapositivaActual = indicesDiapositiva;
    
    // Agregar clase active a nueva diapositiva e indicador
    diapositivas[diapositivaActual].classList.add('active');
    indicadores[diapositivaActual].classList.add('active');
    
    // PROBLEMA: No se actualizan atributos ARIA
}

// Funciones del pie de página (placeholder)
function showPage(pagina) {
    console.log('Mostrando página:', pagina);
    alert(`Navegando a la página ${pagina}`);
}

// PROBLEMA: Auto-avance del carrusel sin pausar en hover/focus
function startCarouselAutoplay() {
    return setInterval(() => {
        moveCarousel(1);
    }, 5000);
}

// Inicializar página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página cargada');
    
    // PROBLEMA: Cerrar dropdown al hacer clic fuera - sin actualización de ARIA
    document.addEventListener('click', function(event) {
        const dropdown = document.getElementById('rating-dropdown');
        const trigger = document.querySelector('.dropdown-trigger');
        
        if (dropdown && !dropdown.contains(event.target) && !trigger.contains(event.target)) {
            dropdown.classList.remove('show');
            // PROBLEMA: No se actualiza aria-expanded
        }
    });
    
    // PROBLEMA: Cerrar modal al hacer clic fuera - sin gestión de foco apropiada
    const modal = document.getElementById('movie-modal');
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal();
            }
        });
    }
    
    // PROBLEMA: Manejo de tecla Escape limitado
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            // Cerrar modal si está abierto
            const modal = document.getElementById('movie-modal');
            if (modal && modal.classList.contains('show')) {
                closeModal();
                return;
            }
            
            // Cerrar dropdown si está abierto
            const dropdown = document.getElementById('rating-dropdown');
            if (dropdown && dropdown.classList.contains('show')) {
                toggleDropdown();
                // PROBLEMA: No se devuelve el foco al trigger
                return;
            }
        }
    });
    
    // PROBLEMA: Auto-reproducción sin pausar en hover/focus
    const autoplayInterval = startCarouselAutoplay();
    
    // PROBLEMA: No se pausa el auto-play en hover/focus
    // const carouselContainer = document.querySelector('.carousel-container');
    // No hay manejo de eventos de accesibilidad
});

// PROBLEMA: Sin utilidades de accesibilidad
// No hay función para anunciar a lectores de pantalla
// No hay verificación de preferencias de movimiento reducido
// No hay gestión de foco avanzada
