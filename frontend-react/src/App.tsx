import { Routes, Route } from 'react-router-dom'
import { Home } from './views/Home'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:category" element={<Home />} />
    </Routes>
  )
}

export default App

