// evento submit
$('#loginForm').submit(function(e) {
    e.preventDefault();
    
    // selectores de jQuery
    let email = $('#email').val();
    let password = $('#password').val();
    let messageDiv = $('#loginMessage');

    if (email === 'user@wallet.com' && password === '1234') {
        // alertas 
        messageDiv.attr('class', 'alert alert-success text-center py-2 mb-3');
        messageDiv.text("¡Inicio de sesión exitoso!");
        messageDiv.removeClass('d-none');

        if (!localStorage.getItem('saldo')) {
            localStorage.setItem('saldo', '60000');
        }
        
        setTimeout(function() {
            window.location.href = 'menu.html';
        }, 1500);
    } else {
        messageDiv.attr('class', 'alert alert-danger text-center py-2 mb-3');
        messageDiv.text("Credenciales incorrectas. Intente nuevamente.");
        messageDiv.removeClass('d-none');
    }
});
