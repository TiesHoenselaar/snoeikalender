import { useState } from "react"
import { addRow } from "../lib/googleSheets"
import { useNavigate } from "react-router-dom"


const categories = [
  "Boom",
  "Struik",
  "Vaste plant",
  "Klimplant",
  "Gras",
  "Kruiden",
  "Overig"
]


export default function AddPlant() {

  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")


  async function save() {

    await addRow(
      "plants",
      {
        id: Date.now(),
        name,
        category,
        description
      }
    )


    navigate("/plants")

  }


  return (

    <div className="p-10 bg-green-50 min-h-screen">

      <h1 className="text-3xl font-bold text-green-700">
        🌱 Nieuwe plant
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
        placeholder="Beschrijving"
        rows={5}
        value={description}
        onChange={
          e => setDescription(e.target.value)
        }
      />


      <button
        className="bg-green-700 text-white px-5 py-2 rounded mt-5"
        onClick={save}
      >
        Opslaan
      </button>


    </div>

  )
}