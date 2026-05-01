import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'

function App() {
const [records, setRecords] = useState([])
useEffect(()=>{
  axios.get('/api/records')
  .then((response) => {
    setRecords(response.data)
  })
  .catch((erro) => {
    console.log(erro)
  })
}, [])
  return (
    <>
      <h1>react with backend i will finish this in 15 days</h1>
      <p>{records.length}</p>

      {
        records.map((rec) => (
          <div key={rec.id}>
            <h1>{rec.name}</h1>
            <h3>{rec.gpa}</h3>
          </div>
        ))
      }

    </>
  )
}

export default App
