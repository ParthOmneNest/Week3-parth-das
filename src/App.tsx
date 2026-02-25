import { useState } from 'react'

import './App.css'
import { AuthPanel } from './components/Auth/AuthPanel'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <CounterDisplay/> */}
      <AuthPanel/>
    </>
  )
}

export default App
