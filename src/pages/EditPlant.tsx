import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getSheet, updateRow } from "../lib/googleSheets"


const categories = [
  "Boom",
  "Struik",
  "Vaste plant",
  "Klimplant",
  "Gras",
  "Kruiden",
  "Overig"
]


type Plant = {
  id: string
  name: string
  category: string
  description: string
}


export default function EditPlant() {

  const { id } = useParams()

  const navigate = useNavigate()


  const [name, setName] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")

  const [loading, setLoading] = useState(true)



  useEffect(() => {

    async function loadPlant() {

      const plants =
        await getSheet("plants")


      const plant =
        plants.find(
          (p: Plant) =>
            String(p.id) === String(id)
        )


      if (plant) {

        setName(plant.name)
        setCategory(plant.category)
        setDescription(plant.description)

      }


      setLoading(false)

    }


    loadPlant()

  }, [id])



  async function save() {


    await updateRow(
      "plants",
      {
        id,
        name,
        category,
        description
      }
    )


    navigate("/plants")

  }



  if (loading) {

    return (
      <div className="p-10">
        Laden...
      </div>
    )

  }



  return (

    <div className="p-10 bg-green-50 min-h-screen">


      <h1 className="text-3xl font-bold text-green-700">
        ✏️ Plant aanpassen
      </h1>



      <input

        className="border p-2 block mt-5 w-full max-w-md"

        placeholder="Naam"

        value={name}

        onChange={
          e => setName(e.target.value)
        }

      />



      <select

        className="border p-2 block mt-3 w-full max-w-md"

        value={category}

        onChange={
          e => setCategory(e.target.value)
        }

      >

        <option value="">
          Kies categorie
        </option>


        {categories.map(cat => (

          <option
            key={cat}
            value={cat}
          >
            {cat}
          </option>

        ))}


      </select>



      <textarea

        className="border p-2 block mt-3 w-full max-w-md"

        rows={5}

        placeholder="Beschrijving"

        value={description}

        onChange={
          e => setDescription(e.target.value)
        }

      />



      <div className="flex gap-3 mt-5">


        <button

          className="bg-green-700 text-white px-5 py-2 rounded"

          onClick={save}

        >
          Opslaan
        </button>



        <button

          className="bg-gray-500 text-white px-5 py-2 rounded"

          onClick={() => navigate("/plants")}

        >
          Annuleren
        </button>


      </div>


    </div>

  )

}