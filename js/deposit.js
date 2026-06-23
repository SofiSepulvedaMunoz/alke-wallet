// obtener saldo del local storage
let saldoActual = parseFloat(localStorage.getItem('saldo') || '60000');
$('#currentBalanceRef').text('$' + saldoActual);

$('#linkVolver').click(function(e) {
    e.preventDefault();
    window.location.href = 'menu.html';
});

$('#depositForm').submit(function(e) {
    e.preventDefault();
    let montoInput = $('#depositAmount').val();
    let monto = parseFloat(montoInput);

    if (monto > 0) {
        let nuevoSaldo = saldoActual + monto;
        // nuevo balance calculado
        localStorage.setItem('saldo', nuevoSaldo.toString());

        // obtener cuántas transacciones van guardadas hasta ahora 
        let contador = parseInt(localStorage.getItem('cantidadTransacciones') || '0');

        // incrementar el contador para la nueva transacción
        contador = contador + 1;

        // guardar los datos de esta transacción usando el número del contador en la clave
        localStorage.setItem('tx_descripcion_' + contador, 'Depósito');
        localStorage.setItem('tx_tipo_' + contador, 'deposito');
        localStorage.setItem('tx_monto_' + contador, monto.toString());

        // actualizar el contador general en el Local Storage
        localStorage.setItem('cantidadTransacciones', contador.toString());

        // inyección dinámica de la alerta 
        let alertaHtml = '<div class="alert alert-success text-center py-2 mb-3">¡Depósito realizado con éxito!</div>';
        $('#alert-container').html(alertaHtml);

        // mensaje con el monto depositado abajo del formulario
        $('#depositSummary').text('Monto depositado recientemente: $' + monto).removeClass('d-none');

        // redirección con retraso de 2 segundos 
        setTimeout(function() {
            window.location.href = 'menu.html';
        }, 2000);
        }
    });