/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html", // Incluye tu archivo HTML principal
    "./js/**/*.{js}", // Incluye todos los archivos JS dentro de la carpeta js
  ],
  theme: {
    extend: {},
  },
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}