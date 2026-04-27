
import { Route, Routes } from "react-router-dom"
import { First } from "./PAGE/first.tsx"
import { Second } from "./PAGE/second.tsx"
import { Third } from "./PAGE/third.tsx"


function App() {
  
  return (
    <>
  <Routes>
        <Route path='/' element={<First />} />
        <Route path='/second' element={<Second />} />
        <Route path='/third' element={<Third />} />
  </Routes>
    </>
  )
}

export default App
