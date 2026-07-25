import { useEffect, useState } from "react"
import { getSheet, deleteRow } from "../lib/googleSheets"


type Plant = {
  id: string
  name: string
  category: string
  description: string
}


export default function Plants() {

  const [plants, setPlants] = useState<Plant[]>([])



  async function loadPlants(){

    const data =
      await getSheet("plants")

    setPlants(data)

  }



  useEffect(()=>{

    loadPlants()

  },[])



  async function removePlant(id:string){

    if(!confirm(
      "Plant verwijderen?"
    )) return


    await deleteRow(
      "plants",
      id
    )


    loadPlants()

  }



  return (

    <div className="p-10 bg-green-50 min-h-screen">


      <h1 className="text-4xl font-bold text-green-700">
        🌱 Planten
      </h1>


      <a
        href="#/add-plant"
        className="inline-block mt-5 bg-green-700 text-white px-5 py-2 rounded"
      >
        + Nieuwe plant
      </a>



      <div className="mt-8 grid gap-5">


        {plants.map(plant=>(


          <div
            key={plant.id}
            className="bg-white rounded shadow p-5"
          >

            <h2 className="text-2xl font-bold">
              {plant.name}
            </h2>


            <p className="mt-2">
              Categorie:
              {" "}
              {plant.category}
            </p>


            <p>
              {plant.description}
            </p>



            <div className="flex gap-3 mt-5">


              <a
                href={`#/edit-plant/${plant.id}`}
                className="bg-blue-400 text-white px-4 py-2 rounded"
              >
                ✏️ Bewerken
              </a>



              <button
                onClick={()=>
                  removePlant(plant.id)
                }
                className="bg-red-400 text-white px-4 py-2 rounded"
              >
                🗑️ Verwijderen
              </button>


            </div>


          </div>


        ))}


      </div>


    </div>

  )

}