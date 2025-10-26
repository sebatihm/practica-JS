/* Agrega tu código js ... */
const factura = Number(prompt('Ingrese el total de la factura'));
const propinaPercent = 0.10;

if(isNaN(factura)){
    alert('El input no es un numero');
    console.log('Recargue la pagina para intentarlo nuevamente');
}else{
    let propina = factura * propinaPercent;

    console.log('Para una factura de $' + factura + ', la propina debe ser $'+ propina);
}

