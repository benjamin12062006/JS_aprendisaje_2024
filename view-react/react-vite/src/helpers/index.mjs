export function formatearDinero(valor) {
  const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  return formatter.format(valor);
}

export function calcularTotalPagar(cantidad, plazo) {
  let interesBase = 1;
  if(cantidad < 5000) {
    interesBase = 1.0;
  } else if(cantidad < 10000) {
    interesBase = 1.1;
  } else if(cantidad < 15000) {
    interesBase = 1.2;
  } else {
    interesBase = 1.3;
  }
  let factorPlazo = 1;
  if(plazo === 6) factorPlazo = 1.1;
  else if(plazo === 12) factorPlazo = 1.2;
  else if(plazo === 24) factorPlazo = 1.3;
  
  return cantidad * interesBase * factorPlazo;
}
