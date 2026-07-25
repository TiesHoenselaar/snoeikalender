import { useEffect, useState } from "react"
import { addRow, getSheet } from "../lib/googleSheets"


type Plant = {
  id: string
  name: string
}


const taskTypes = [
  "✂️ Snoeien",
  "✂️ Knippen",
  "💩 Bemesten",
  "🪴 Verplanten",
  "💧 Water geven"
]


export default function AddMaintenance() {

  const [plants, setPlants] = useState<Plant[]>([])

  const [plantId, setPlantId] = useState("")
  const [taskType, setTaskType] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [description, setDescription] = useState("")


  useEffect(() => {

    async function loadPlants() {

      const data = await getSheet("plants")

      setPlants(data)

    }

    loadPlants()

  }, [])



  async function save() {

    await addRow(
      "maintenance_tasks",
      {
        id: Date.now(),
        plant_id: plantId,
        task_type: taskType,
        start_date: startDate,
        end_date: endDate,
        description: description
      }
    )


    alert("Onderhoud toegevoegd")


    setPlantId("")
    setTaskType("")
    setStartDate("")
    setEndDate("")
    setDescription("")

  }



  return (

    <div className="p-10 bg-green-50 min-h-screen">


      <h1 className="text-3xl font-bold text-green-700">
        ✂️ Onderhoud toevoegen
      </h1>


      {/* Plant dropdown */}

      <select
        className="border p-2 mt-5 block w-full max-w-md"
        value={plantId}
        onChange={
          e => setPlantId(e.target.value)
        }
      >

        <option value="">
          Kies plant
        </option>


        {plants.map(plant => (

          <option
            key={plant.id}
            value={plant.id}
          >
            {plant.name}
          </option>

        ))}

      </select>



      {/* Maintenance type */}

      <select
        className="border p-2 mt-3 block w-full max-w-md"
        value={taskType}
        onChange={
          e => setTaskType(e.target.value)
        }
      >

        <option value="">
          Kies onderhoud
        </option>


        {taskTypes.map(type => (

          <option
            key={type}
            value={type}
          >
            {type}
          </option>

        ))}

      </select>



      {/* Dates */}

      <label className="block mt-5">
        Start datum
      </label>

      <input
        type="date"
        className="border p-2 mt-1"
        value={startDate}
        onChange={
          e => setStartDate(e.target.value)
        }
      />



      <label className="block mt-5">
        Eind datum
      </label>

      <input
        type="date"
        className="border p-2 mt-1"
        value={endDate}
        onChange={
          e => setEndDate(e.target.value)
        }
      />

      <label className="block mt-5">
        Beschrijving
      </label>

      <textarea
        className="border p-2 mt-1 block w-full max-w-md"
        rows={4}
        placeholder="Bijvoorbeeld: verwijder dode takken en dun de plant uit"
        value={description}
        onChange={
          e => setDescription(e.target.value)
        }
      />



      <button
        className="bg-green-700 text-white px-5 py-2 rounded mt-6"
        onClick={save}
      >
        Opslaan
      </button>


    </div>

  )

}