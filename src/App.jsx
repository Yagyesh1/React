import { useState } from 'react'
import InfiniteList from './questions/infiniteList/InfiniteList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className=''>
     <InfiniteList/>
    </div>
  )
}

export default App
