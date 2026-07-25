import { HashRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Plants from './pages/Plants'
import PlantDetail from './pages/PlantDetail'
import Calendar from './pages/Calendar'
import Navbar from './components/Navbar'


function App() {

  return (

    <HashRouter>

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

    </HashRouter>

  )
}

export default App