import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Hola Mundo AWS 🚀</h1>
      <p>Proyecto React desplegado con Terraform</p>

      <button onClick={() => setCount(count + 1)}>
        Contador: {count}
      </button>

      <p style={{ marginTop: "20px" }}>
        Aplicación desarrollada con React + Vite
      </p>
    </div>
  )
}

export default App