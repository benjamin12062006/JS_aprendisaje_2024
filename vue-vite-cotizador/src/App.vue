<script setup >
import Header from './components/Header.vue'
import Button from './components/Button.vue'
import { ref, reactive, computed, watch } from 'vue'
import {calcularTotalPagar} from './helpers'
//dos formas de hacer lo mismo



const cantidad = ref(10000)
const meses = ref(6)
// const state = reactive({
  //   cantidad: 0
  // })
  
  // console.log(cantidad.value)
  // console.log(state.cantidad)  
const total = ref(0);
const MAX= 20000
const MIN= 0
const STEP= 100

const formatearDinero = (valor) => {
  const formatter = new Intl.NumberFormat('en-US',{
    style: 'currency',
    currency: 'EUR'
  });
  return formatter.format(valor)
}

watch([cantidad,meses],()=>{
  total.value = calcularTotalPagar(cantidad.value,meses.value);
}, {inmediate:true});

const pagoMensual = computed(()=>{
  return formatearDinero(total.value / meses.value)
})



const handleChange = (event) => {
    cantidad.value = (+event.target.value) 
  console.log(cantidad.value)
}

const handleincrementar = (texto) => {
  const valor = cantidad.value + STEP
  if(valor <= MAX) {
    cantidad.value = valor
    return;
  }
  texto();
}

const handledecrementar = () => {
  const valor = cantidad.value - STEP
  if(valor <= MIN) {
    alert('No puedes solicitar menos de 0');
        return;
  }
  cantidad.value = valor;
}

// export default {
//   components: {
//     Header
//   },
//   methods: {
//     handleChange(event) {
//       console.log(event.target.value)
//     }
//   }
// }

</script>

<template>
  <div class="container mx-auto mt-20">
    <div class="max-w-4xl mx-auto bg-white p-10 rounded-lg shadow-xl">
      <Header />
      <div class="mt-10">
        <label for="range" class="text-lg font-semibold text-gray-600">Cantidad a solicitar</label>
        
        <div class="flex justify-between my-6">
          <Button 
            operador="-"
            @fn="handledecrementar"
          />
          <Button 
            operador="+"
            @fn="handleincrementar"
          />
        </div>
        
        <input
            type="range"
            id="range"
            class="w-full bg-gray-200 accent-lime-500 hover:bg-gray-300 rounded-lg mt-2"
            :min="MIN"
            :max="MAX"
            :step="STEP"
            v-model.number="cantidad"
                                
        />

        <!-- @input="handleChange" -->
        <p class="text-4xl font-bold text-center text-lime-500 my-6 bg-white shadow-md rounded-lg border-2 border-lime-300 p-4 transition-all duration-300">
          {{formatearDinero(cantidad)}}
        </p>

        <div class="mb-8">
          <h2 class="text-2xl font-bold text-gray-700 mb-4">Plazo a pagar</h2>
            <div class="flex justify-center gap-4">
            <select 
              class="w-full md:w-1/2 p-3 bg-white border-2 border-lime-500 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent text-center text-lg font-semibold cursor-pointer appearance-none"
              style="background-image: url('data:image/svg+xml;charset=US-ASCII,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22292.4%22 height=%22292.4%22><path fill=%22%2384cc16%22 d=%22M287 69.4a17.6 17.6 0 0 0-13-5.4H18.4c-5 0-9.3 1.8-12.9 5.4A17.6 17.6 0 0 0 0 82.2c0 5 1.8 9.3 5.4 12.9l128 127.9c3.6 3.6 7.8 5.4 12.8 5.4s9.2-1.8 12.8-5.4L287 95c3.5-3.5 5.4-7.8 5.4-12.8 0-5-1.9-9.2-5.5-12.8z%22/></svg>'); background-repeat: no-repeat; background-position: right 1rem center; background-size: 0.8em;"
              :value="meses"
              v-model.number="meses"
            >
              <option value="6" class="text-black">6 Meses</option>
              <option value="12" class="text-black">12 Meses</option>
              <option value="24" class="text-black">24 Meses</option>
            </select>
            </div>
          
          <div class="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p class="text-center text-gray-700">
              Has seleccionado un plazo de <span class="font-bold text-lime-600">{{ plazo }} meses</span>
            </p>
          </div>
        </div>

         <!-- Resumen del préstamo -->
        <div v-if="total > 0" class="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h3 class="text-xl font-semibold mb-4 text-gray-800">Resumen del Préstamo</h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="text-gray-600">Cantidad solicitada:</p>
              <p class="text-xl font-bold text-gray-800">{{ formatearDinero(cantidad) }}</p>
            </div>
            
            <div>
              <p class="text-gray-600">Plazo:</p>
              <p class="text-xl font-bold text-gray-800">{{ meses }} meses</p>
            </div>
            
            <div>
              <p class="text-gray-600">Cuota mensual estimada:</p>
              <p class="text-xl font-bold text-lime-600">{{ pagoMensual }}</p>
            </div>
            
            <div>
              <p class="text-gray-600">Total a pagar:</p>
              <p class="text-xl font-bold text-gray-800">{{formatearDinero(total)}}</p>
            </div>
          </div>
        </div>
        <p v-else class="text-center">Añade una cantidad </p>
        
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
