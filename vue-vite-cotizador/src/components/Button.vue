<script setup>
defineProps({
  operador: {
    type: String,
    required: true
  }
//   fn: {
//     type: Function,
//     required: true
//   }
})

const hola = () => {
  console.log('hola')
}
</script>

<template>
  <button 
    class="bg-lime-500 hover:bg-lime-600 text-white font-bold py-2 px-4 rounded w-10 h-10 flex items-center justify-center"
    @click="$emit('fn',hola())"
  >
    {{ operador }}
  </button>
</template>
