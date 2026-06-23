let listaTransacciones = [
    { descripcion: "Compra en línea", tipo: "compra", monto: -50.00 },
    { descripcion: "Depósito", tipo: "deposito", monto: 100.00 },
    { descripcion: "Transferencia recibida", tipo: "transferencia", monto: 75.00 },
    { descripcion: "Compra en línea", tipo: "compra", monto: -5550.00 },
    { descripcion: "Depósito misma cuenta", tipo: "deposito", monto: 10500.00 },
    { descripcion: "Transferencia recibida", tipo: "transferencia", monto: 7575.00 }
];

// leer cuántas transacciones se han acumulado en total
let totalNuevas = parseInt(localStorage.getItem('cantidadTransacciones') || '0');

// usar ciclo for para reconstruir los objetos uno a uno desde el Local Storage
for (let i = 1; i <= totalNuevas; i++) {
    let desc = localStorage.getItem('tx_descripcion_' + i);
    let tipo = localStorage.getItem('tx_tipo_' + i);
    let montoText = localStorage.getItem('tx_monto_' + i);

    if (desc !== null && tipo !== null && montoText !== null) {
    // agregar el movimiento al inicio del arreglo para que aparezca primero
        listaTransacciones.unshift({
            descripcion: desc,
            tipo: tipo,
            monto: parseFloat(montoText)
        });
    }
}

$('#linkVolver').click(function(e) {
    e.preventDefault();
    window.location.href = 'menu.html';
});

// formato legible 
function getTipoTransaccion(tipo) {
    if (tipo === "compra") return "Compra registrada";
    if (tipo === "deposito") return "Depósito en cuenta";
    if (tipo === "transferencia") return "Transferencia";
    return "Otro";
}

// limpiar y renderizar dinámicamente 
function mostrarUltimosMovimientos(filtro) {
    let container = $('#movimientosContainer');
    container.empty(); 
    
    listaTransacciones.forEach(function(tx) {
        if (filtro === "todos" || tx.tipo === filtro) {
            let li = $('<li class="list-group-item"></li>');
            let signo = tx.monto > 0 ? "+$" : "-$";
            let montoAbsoluto = Math.abs(tx.monto).toFixed(2);
            let tagLegible = getTipoTransaccion(tx.tipo);
            
            li.text(tx.descripcion + " (" + tagLegible + ") " + signo + montoAbsoluto);
            container.append(li);
        }
    });
}

// escucha el evento change sobre el elemento select
$('#filtroTipo').change(function() {
    let seleccion = $(this).val();
    mostrarUltimosMovimientos(seleccion);
});

// renderizado inicial
mostrarUltimosMovimientos("todos");
