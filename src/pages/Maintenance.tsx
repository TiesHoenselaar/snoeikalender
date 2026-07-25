import { useEffect, useState } from "react"
import { getSheet, deleteRow } from "../lib/googleSheets"


type MaintenanceTask = {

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



function formatDate(date: string) {

    return new Date(date)
        .toLocaleDateString(
            "nl-NL"
        )

}



export default function Maintenance() {


    const [tasks, setTasks] =
        useState<MaintenanceTask[]>([])



    async function loadData() {


        const tasksData =
            await getSheet(
                "maintenance_tasks"
            )


        const plants =
            await getSheet(
                "plants"
            )



        const merged =
            tasksData.map(
                (task: MaintenanceTask) => {


                    const plant =
                        plants.find(
                            (p: Plant) =>
                                String(p.id)
                                ===
                                String(task.plant_id)
                        )



                    return {

                        ...task,

                        plant_name:
                            plant?.name ??
                            "Onbekende plant"

                    }


                })



        setTasks(
            merged
        )


    }




    useEffect(() => {

        loadData()

    }, [])



    async function removeTask(
        id: string
    ) {


        if (!confirm(
            "Onderhoud verwijderen?"
        )) return



        await deleteRow(
            "maintenance_tasks",
            id
        )



        loadData()


    }





    return (

        <div className="p-10 bg-green-50 min-h-screen">


            <h1 className="text-4xl font-bold text-green-700">
                ✂️ Onderhoud
            </h1>



            <a
                href="#/add-maintenance"
                className="inline-block mt-5 bg-green-700 text-white px-5 py-2 rounded"
            >
                + Onderhoud toevoegen
            </a>



            <div className="mt-8 space-y-5">


                {tasks.map(task => (


                    <div
                        key={task.id}
                        className="bg-white p-5 rounded shadow"
                    >


                        <h2 className="text-xl font-bold">

                            {task.plant_name}

                        </h2>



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



                        <div className="flex gap-3 mt-5">


                            <a
                                href={`#/edit-maintenance/${task.id}`}
                                className="bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                ✏️ Bewerken
                            </a>



                            <button

                                onClick={() =>
                                    removeTask(task.id)
                                }

                                className="bg-red-600 text-white px-4 py-2 rounded"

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