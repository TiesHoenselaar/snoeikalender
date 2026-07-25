import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Plants from './pages/Plants'
import PlantDetail from './pages/PlantDetail'
import Navbar from './components/Navbar'
import Calendar from './pages/Calendar'


function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/plants"
          element={<Plants />}
        />

        <Route
          path="/plants/:id"
          element={<PlantDetail />}
        />

        <Route
          path="/calendar"
          element={<Calendar />}
        />

      </Routes>

    </BrowserRouter>

  )
}

export default App