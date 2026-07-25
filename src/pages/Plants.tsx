import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import PlantCard from '../components/PlantCard'


type Plant = {
  id: string
  name: string
  latin_name: string | null
  category: string | null
  description: string | null
}


function Plants() {

  const [plants, setPlants] = useState<Plant[]>([])


  useEffect(() => {

    async function loadPlants() {

      const { data, error } =
        await supabase
          .from('plants')
          .select('*')


      if (error) {
        console.error(error)
        return
      }


      setPlants(data)

    }


    loadPlants()

  }, [])



  return (

    <div className="min-h-screen bg-green-50 p-10">

      <h1 className="text-4xl font-bold text-green-700">
        🌿 Planten
      </h1>


      <div className="mt-8 grid gap-5 md:grid-cols-3">

        {plants.map(plant => (

          <PlantCard
            key={plant.id}
            plant={plant}
          />

        ))}

      </div>

    </div>

  )
}


export default Plants