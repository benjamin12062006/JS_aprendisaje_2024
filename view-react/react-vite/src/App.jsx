import { useState, useEffect } from 'react'
import Header from './components/header'
import Button from './components/Button'
import { formatearDinero, calcularTotalPagar } from './helpers/index.mjs'

function App() {
  const min = 1000;
  const max = 20000;
  const step = 100;

  const [cantidad, setCantidad] = useState(min);
  const [meses, setMeses] = useState(6);
  const [totalPagar, setTotalPagar] = useState(0);
  const [pagoMensual, setPagoMensual] = useState(0);

  const handleChange = (e) => {
    setCantidad(+e.target.value);
  };

  const handleDecremento = () => {
    const valor = cantidad - step;
    if(valor < min) {
      alert('Cantidad no válida');
      return;
    }
    setCantidad(valor);
  };

  const handleIncremento = () => {
    const valor = cantidad + step;
    if(valor > max) {
      alert('Cantidad no válida');
      return;
    }
    setCantidad(valor);
  };

  useEffect(() => {
    const total = calcularTotalPagar(cantidad, meses);
    setTotalPagar(total);
    setPagoMensual(total / meses);
  }, [cantidad, meses]);

  return (
    <div className="my-20 max-w-lg mx-auto bg-white shadow p-10">
      <Header />
      <div className="flex justify-between my-6">
        <Button operador="-" fn={handleDecremento} />
        <Button operador="+" fn={handleIncremento} />
      </div>
      <input 
        type="range" 
        min={min} 
        max={max} 
        step={step}
        value={cantidad}
        onChange={handleChange}
        className="w-full h-6 bg-gray-300 accent-blue-500 hover:accent-blue-600"
      />
      <p className="text-center my-10 text-5xl font-extrabold text-indigo-600">
        {formatearDinero(cantidad)}
      </p>
      <h2 className="text-center text-2xl font-bold mb-4">
        Elige un plazo a pagar:
      </h2>
      <select 
        className="w-full p-2 border rounded mb-10"
        value={meses}
        onChange={(e) => setMeses(+e.target.value)}
      >
        <option value={6}>6 meses</option>
        <option value={12}>12 meses</option>
        <option value={24}>24 meses</option>
      </select>
      <div className="p-4 bg-gray-50 border rounded">
        <h2 className="text-xl font-bold mb-2">Resumen de pagos</h2>
        <p>{`Plazo: ${meses} meses`}</p>
        <p>{`Total a pagar: ${formatearDinero(totalPagar)}`}</p>
        <p>{`Pago mensual: ${formatearDinero(pagoMensual)}`}</p>
      </div>
    </div>
  );
}

export default App;
