/* Agrega tu código js ... */
let billTotals = [50, 150, 20, 500,];
let tips =[];
console.log('Valores a calcular: '+billTotals);

for(let bill of billTotals){
    let percent = 0;
    if(bill > 75){
        percent = 0.10;

    }else if(bill > 30 && bill < 75 ){
        percent = 0.20;
    } else if(bill < 30){
        percent = 0.30;
    }

    tips.push(percent*bill);
}

for (let index = 0; index < billTotals.length; index++) {
    const bill = billTotals[index];
    const tip = tips[index];
    
    console.log('Para una factura de $' + bill + ', la propina debe ser $'+ tip);
    
}

