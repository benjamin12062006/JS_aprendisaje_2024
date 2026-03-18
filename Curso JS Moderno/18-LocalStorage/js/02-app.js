const producto = localStorage.getItem('nombre')
console.log(producto)
const productoJSON =localStorage.getItem('producto')
console.log(JSON.parse(productoJSON))

const meses = localStorage.getItem('meses')
console.log(JSON.parse(meses))



const mesesArray = JSON.parse(meses)
console.log(mesesArray)