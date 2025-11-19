// js/contacto.js
$(function() {
  // 1) Toggle hamburguesa y menú
  var $hamburger = $('#hamburger');
  var $menu = $('#menu');

  $hamburger.on('click', function(e) {
    e.stopPropagation();
    $(this).toggleClass('active');
    $menu.toggleClass('active');
  });

  // cerrar menú si se hace click afuera (útil en mobile)
  $(document).on('click touchstart', function(e) {
    if (!$(e.target).closest('#menu, #hamburger').length) {
      $hamburger.removeClass('active');
      $menu.removeClass('active');
    }
  });

  // 2) Mostrar logo chico al scrollear (si usás esa clase)
  var $header = $('header');
  $(window).on('scroll', function() {
    if ($(window).scrollTop() > 40) {
      $header.addClass('scrolled');
    } else {
      $header.removeClass('scrolled');
    }
  });

  // 3) Envío del formulario: simulación (sin backend)
  $('#form-contacto').on('submit', function(e) {
    e.preventDefault();

    // validación básica
    var nombre = $('#nombre').val().trim();
    var email = $('#email').val().trim();
    var mensaje = $('#mensaje').val().trim();
    if (!nombre || !email || !mensaje) {
      // Podés añadir un mensaje de error visible
      alert('Por favor completá todos los campos.');
      return;
    }

    // animación/feedback
    $('#mensaje-exito').stop(true,true).fadeIn(300).delay(2500).fadeOut(400);

    // reset del formulario
    this.reset();

    // cerrá menú si estaba abierto (mobile)
    $hamburger.removeClass('active');
    $menu.removeClass('active');

    // Si querés enviar realmente: aquí podrías llamar a fetch/EmailJS/PHP
  });

  // 4) Protección: si jQuery no existiera, no ejecutar nada (defensivo)
});

