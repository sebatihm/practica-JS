/* Agrega tu código js ... */
const factura = Number(prompt('Ingrese el total de la factura'));
const propinaPercent = 0.10;

if(isNaN(factura)){
    console.log('Recargue la pagina para intentarlo nuevamente');
    alert('El input no es un numero');
}else{
    let propina = factura * propinaPercent;

    console.log('Para una factura de $' + factura + ', la propina debe ser $'+ propina);
}

