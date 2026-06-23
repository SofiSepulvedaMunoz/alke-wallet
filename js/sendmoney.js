let saldoActual = parseFloat(localStorage.getItem('saldo') || '60000');
let seleccionado = null;

$('#linkVolver').click(function(e) {
    e.preventDefault();
    window.location.href = 'menu.html';
});

// mostrar y ocultar formulario
$('#btnToggleContactForm').click(function() {
    $('#contactFormContainer').removeClass('d-none');
});

$('#btnCancelContact').click(function() {
    $('#contactFormContainer').addClass('d-none');
});

// evento de selección de lista 
$('#contactList').on('click', '.list-group-item', function() {
    $('.list-group-item').removeClass('active-contact');
    $(this).addClass('active-contact');
    seleccionado = $(this).attr('data-name');
    
    // mostrar el botón al seleccionar un contacto
    $('#btnSendMoney').removeClass('d-none');
});

// buscador en la lista 
$('#searchForm').submit(function(e) {
    e.preventDefault();
    let term = $('#searchContact').val().toLowerCase();
    
    $('.list-group-item').each(function() {
        let name = $(this).attr('data-name').toLowerCase();
        if (name.indexOf(term) !== -1) {
            $(this).removeClass('d-none');
        } else {
            $(this).addClass('d-none');
        }
    });
});

// validar y guardar nuevo contacto 
$('#contactForm').submit(function(e) {
  e.preventDefault();
  let name = $('#modalName').val().trim();
  let cbu = $('#modalCbu').val().trim();
  let alias = $('#modalAlias').val().trim();
  let bank = $('#modalBank').val().trim();

  if (name === "" || cbu === "" || alias === "" || bank === "") {
    alert("Todos los campos son obligatorios.");
    return;
  }

  if (cbu.length < 5) {
    alert("El formato del número CBU no es correcto.");
    return;
  }

  let li = $('<li class="list-group-item" data-name="' + name + '"></li>');
  li.html('<div class="contact-info"><span class="contact-name">' + name + '</span><span class="contact-details">CBU: ' + cbu + ', Alias: ' + alias + ', Banco: ' + bank + '</span></div>');
  $('#contactList').append(li);

  // logica de auto-completar
  let nuevaSugerencia = $('<option value="' + name + '">');
  $('#contactosSugeridos').append(nuevaSugerencia);
  // ===============================================================

  $('#contactForm')[0].reset();
  $('#contactFormContainer').addClass('d-none');
});

// enviar fondos 
$('#btnSendMoney').click(function() {
    let notice = $('#statusNotice');
    let montoInput = $('#sendAmount').val();
    let monto = parseFloat(montoInput);

    if (seleccionado === null) {
        notice.attr('class', 'alert alert-danger text-center py-2 mb-3').text("Por favor, seleccione un contacto de la lista.").removeClass('d-none');
        return;
    }

    if (isNaN(monto) || monto <= 0) {
        notice.attr('class', 'alert alert-danger text-center py-2 mb-3').text("Ingrese un monto válido a transferir.").removeClass('d-none');
        return;
    }

    if (monto > saldoActual) {
        notice.attr('class', 'alert alert-danger text-center py-2 mb-3').text("Fondos insuficientes para esta operación.").removeClass('d-none');
        return;
    }

    // guardar cambios del nuevo balance restando el monto
    let nuevoSaldo = saldoActual - monto;
    localStorage.setItem('saldo', nuevoSaldo.toString());
    
    // obtener el contador actual
    let contador = parseInt(localStorage.getItem('cantidadTransacciones') || '0');

    // incrementar el contador
    contador = contador + 1;

    // guardar los datos correspondientes al envío actual usando el número del contador
    localStorage.setItem('tx_descripcion_' + contador, 'Envío a ' + seleccionado);
    localStorage.setItem('tx_tipo_' + contador, 'transferencia');
    localStorage.setItem('tx_monto_' + contador, '-' + monto.toString()); 

    // actualizar el contador general
    localStorage.setItem('cantidadTransacciones', contador.toString());

    // mensaje de confirmación final 
    notice.attr('class', 'alert alert-success text-center py-2 mb-3').text("Transferencia exitosa confirmada.").removeClass('d-none');

    setTimeout(function() {
        window.location.href = 'menu.html';
    }, 1800);
});
