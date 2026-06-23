// recuperar saldo actual desde el local storage
let saldoLocalStorage = localStorage.getItem('saldo') || '60000';
$('#accountBalance').text('$' + saldoLocalStorage);

// función de redirección
function manejarRedireccion(idBoton, nombrePantalla, destino) {
    $('#' + idBoton).click(function(e) {
        e.preventDefault();
        let msgDiv = $('#redirectMessage');
        // mensaje de redirección
        msgDiv.text('Redirigiendo a ' + nombrePantalla);
        msgDiv.removeClass('d-none');
        
        setTimeout(function() {
            window.location.href = destino;
        }, 1200);
    });
}

// vinculación de eventos
manejarRedireccion('btnDeposit', 'Depositar', 'deposit.html');
manejarRedireccion('btnSend', 'Enviar dinero', 'sendmoney.html');
manejarRedireccion('btnTx', 'Últimos movimientos', 'transactions.html');