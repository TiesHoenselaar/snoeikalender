import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'


function PlantDetail() {

  const { id } = useParams()

  const [plant, setPlant] = useState<any>(null)
  const [tasks, setTasks] = useState<any[]>([])


  useEffect(() => {

    async function loadPlant() {


      const { data: plantData } =
        await supabase
          .from('plants')
          .select('*')
          .eq('id', id)
          .single()


      setPlant(plantData)



      const { data: taskData } =
        await supabase
          .from('maintenance_tasks')
          .select('*')
          .eq('plant_id', id)


      setTasks(taskData ?? [])

    }


    loadPlant()

  }, [id])



  if (!plant) {
    return (
      <p className="p-10">
        Laden...
      </p>
    )
  }



  return (

    <div className="min-h-screen bg-green-50 p-10">


      <h1 className="text-4xl font-bold text-green-700">
        {plant.name}
      </h1>


      <p className="italic mt-2">
        {plant.latin_name}
      </p>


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
            className="bg-white rounded shadow p-5"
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