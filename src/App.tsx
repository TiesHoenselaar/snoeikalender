import { HashRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Plants from './pages/Plants'
import PlantDetail from './pages/PlantDetail'
import Navbar from './components/Navbar'
import AddPlant from "./pages/AddPlant"
import AddMaintenance from "./pages/AddMaintenance"
import Maintenance from "./pages/Maintenance"
import EditPlant from "./pages/EditPlant"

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
          path="/maintenance"
          element={<Maintenance />}
          />

        <Route
          path="/plants/:id"
          element={<PlantDetail />}
        />

        <Route
          path="/add-plant"
          element={<AddPlant />}
          />


          <Route
          path="/add-maintenance"
          element={<AddMaintenance />}
          />

          <Route
            path="/edit-plant/:id"
            element={<EditPlant />}
          />

      </Routes>

    </HashRouter>

  )
}

export default App