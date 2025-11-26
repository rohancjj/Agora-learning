import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import AppBuilder from '@appbuilder/react'

function App() {
  const[count,setCount] = useState(0)

  return(
    <div className="App">
      <button onClick={()=>setCount((count => count + 1))}>
          count is {count}
      </button>
      <AppBuilder.View/>
    </div>
  )
}

export default App
