// 2) Calcular el promedio de tres números e imprimir el resultado

const Notas = [
    { nombre: 'nota1', valor: 15 },
    { nombre: 'nota2', valor: 34 },
    { nombre: 'nota3', valor: 33 },
    { nombre: 'nota4', valor: 4 },
    { nombre: 'nota5', valor: 76 },
    { nombre: 'nota6', valor: 45 },
    { nombre: 'nota7', valor: 98 },
    { nombre: 'nota8', valor: 34 },
]

const promedio = (notas) => {
    const suma = notas.reduce((acumulador, nota) => acumulador + nota.valor, 0);
    return suma / notas.length;
}

console.log(promedio(Notas));

