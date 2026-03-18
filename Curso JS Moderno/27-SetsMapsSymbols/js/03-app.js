

const cliente = new Map()
cliente.set('nombre','Karen')
cliente.set('tipo','Gold')
cliente.set('lugar','Imperial')
cliente.set('patrimonio','1000000$')
cliente.set('false','true')
cliente.set([3],'true')
console.log(cliente)
console.log(cliente.size)
console.log(cliente.has('lugar'))
console.log(cliente.get('nombre'))

cliente.clear()
console.log(cliente)

const paciente = new Map([['nombre:','paciente'],
                          ['cuarto:','no definido']])

paciente.set('dr','Dr Asignado')
console.log(paciente)

paciente.forEach(datos=>{
    console.log(datos)
})