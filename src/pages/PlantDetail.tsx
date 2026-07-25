import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getSheet } from '../lib/googleSheets'


type Plant = {
  id: string
  name: string
  latin_name: string | null
  category: string | null
  description: string | null
}


type Task = {
  id: string
  plant_id: string
  task_type: string
  start_week: string
  end_week: string
  description: string
}


function PlantDetail() {

  const { id } = useParams()

  const [plant, setPlant] = useState<Plant | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])


  useEffect(() => {

    async function loadData() {

      const plants = await getSheet("plants")

      const selectedPlant = plants.find(
      (plant: Plant) => String(plant.id) === id
    )

      setPlant(selectedPlant)


      const allTasks = await getSheet("maintenance_tasks")

      console.log("All maintenance tasks:", allTasks)

      const plantTasks = allTasks.filter(
        (task: Task) =>
          String(task.plant_id) === id
      )

      console.log("Tasks for this plant:", plantTasks)

      setTasks(plantTasks)

    }


    loadData()

  }, [id])


  if (!plant) {

    return (
      <div className="p-10">
        Laden...
      </div>
    )

  }


  return (

    <div className="min-h-screen bg-green-50 p-10">

      <h1 className="text-4xl font-bold text-green-700">
        {plant.name}
      </h1>


      {plant.latin_name && (
        <p className="italic mt-2">
          {plant.latin_name}
        </p>
      )}


      <p className="mt-5">
        {plant.description}
      </p>


      <h2 className="mt-10 text-2xl font-bold">
        Onderhoud
      </h2>


      <div className="mt-5 space-y-4">

        {tasks.map(task => (

          <div
            key={task.id}
            className="rounded bg-white p-5 shadow"
          >

            <h3 className="font-bold">
              ✂️ {task.task_type}
            </h3>

            <p>
              Week {task.start_week} - {task.end_week}
            </p>

            <p>
              {task.description}
            </p>

          </div>

        ))}

      </div>


    </div>

  )

}


export default PlantDetail