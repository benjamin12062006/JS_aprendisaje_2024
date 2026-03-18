const disHoy = new Date();
moment.locale('es');
console.log(moment().format('MMM Do YYYY h:m:s a'))
console.log(moment().format('LLLL',disHoy));

console.log(moment().add(3,'days').calendar())
