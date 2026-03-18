const calcularTotalPagar= (cantidad,plazo) =>{
    let total = 0;

    if(cantidad < 5000){
        total = cantidad * 1.5;
    }else if(cantidad >= 5000 && cantidad < 10000){
        total = cantidad * 1.2;

    }else if (cantidad >= 10000 && cantidad < 15000){
        total = cantidad * 1;
    }else{
        total = cantidad * 0.8;
    }

    //plazo mayor interes
    if(plazo == 6){
        total = total * 1.1;
    }else if(plazo == 12){
        total = total * 1.2;
    }else{
        total = total * 1.3;
    }

    return total;
}

export{
    calcularTotalPagar
}

