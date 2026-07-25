import { useEffect, useState } from "react"
import { getSheet } from "../lib/googleSheets"


type Task = {
  id: string
  plant_id: string
  task_type: string
  start_date: string
  end_date: string
  description: string
  plant_name?: string
}


type Plant = {
  id: string
  name: string
}

function formatDate(dateString: string) {

  return new Date(dateString)
    .toLocaleDateString("nl-NL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    })

}


export default function Home() {


  const [tasks, setTasks] = useState<Task[]>([])



  useEffect(() => {


    async function loadData() {


      const tasksData =
        await getSheet("maintenance_tasks")


      const plantsData =
        await getSheet("plants")



      const mergedTasks =
        tasksData.map((task: Task) => {


          const plant =
            plantsData.find(
              (p: Plant) =>
                String(p.id) === String(task.plant_id)
            )


          return {

            ...task,

            plant_name:
              plant?.name ?? "Onbekende plant"

          }


        })



      const today =
        new Date()



      const activeTasks =
        mergedTasks.filter(
          (task: Task) => {


            const start =
              new Date(task.start_date)


            const end =
              new Date(task.end_date)


            return (
              today >= start &&
              today <= end
            )

          }
        )



      setTasks(activeTasks)


    }


    loadData()


  }, [])



  return (

    <div className="min-h-screen bg-green-50 p-10">


      <h1 className="text-4xl font-bold text-green-700">
        🌱 Dashboard
      </h1>


      <div className="flex gap-4 mt-6">


        <a
          href="#/add-plant"
          className="bg-green-700 text-white px-5 py-2 rounded"
        >
          🌱 Plant toevoegen
        </a>


        <a
          href="#/add-maintenance"
          className="bg-green-700 text-white px-5 py-2 rounded"
        >
          ✂️ Onderhoud toevoegen
        </a>


      </div>



      <h2 className="text-2xl font-bold mt-10">
        Onderhoud vandaag
      </h2>



      {tasks.length === 0 && (

        <p className="mt-5">
          Geen onderhoud gepland 🎉
        </p>

      )}



      <div className="mt-5 space-y-4">


        {tasks.map(task => (


          <div
            key={task.id}
            className="bg-white p-5 rounded shadow"
          >

            <h3 className="text-xl font-bold">
              {task.plant_name}
            </h3>


            <p>
              ✂️ {task.task_type}
            </p>


            <p>
              📅 {formatDate(task.start_date)}
              {" "}
              t/m
              {" "}
              {formatDate(task.end_date)}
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