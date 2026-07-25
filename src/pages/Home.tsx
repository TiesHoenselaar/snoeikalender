import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

type Task = {
  id: string
  task_type: string
  description: string | null
  start_week: number
  end_week: number
  plants: {
    name: string
  }[]
}


function getWeekNumber(date: Date) {
  const d = new Date(
    Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    )
  )

  const dayNum = d.getUTCDay() || 7

  d.setUTCDate(
    d.getUTCDate() + 4 - dayNum
  )

  const yearStart = new Date(
    Date.UTC(
      d.getUTCFullYear(),
      0,
      1
    )
  )

  return Math.ceil(
    (
      (
        d.getTime() - yearStart.getTime()
      ) / 86400000 + 1
    ) / 7
  )
}


function Home() {

  const [tasks, setTasks] = useState<Task[]>([])
  const week = getWeekNumber(new Date())


  useEffect(() => {

    async function loadTasks() {

      const { data, error } = await supabase
        .from('maintenance_tasks')
        .select(`
          id,
          task_type,
          description,
          start_week,
          end_week,
          plants (
            name
          )
        `)


      if (error) {
        console.error(error)
        return
      }


      const filtered = data.filter(task =>
        week >= task.start_week &&
        week <= task.end_week
      )


      setTasks(filtered as Task[])
    }


    loadTasks()

  }, [])



  return (

    <div className="min-h-screen bg-green-50 p-10">

      <h1 className="text-4xl font-bold text-green-700">
        🌱 Snoeikalender
      </h1>


      <h2 className="mt-5 text-xl">
        Deze week: week {week}
      </h2>


      {tasks.length === 0 ? (

        <p className="mt-6">
          Geen onderhoud gepland 🎉
        </p>

      ) : (

        <div className="mt-6 space-y-4">

          {tasks.map(task => (

            <div
              key={task.id}
              className="bg-white rounded-lg shadow p-5"
            >

              <h3 className="text-xl font-bold">
                {task.plants[0]?.name}
              </h3>

              <p>
                ✂️ {task.task_type}
              </p>

              <p>
                {task.description}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>

  )
}


export default Home