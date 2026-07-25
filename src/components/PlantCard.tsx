import { Link } from 'react-router-dom'

type Plant = {
  id: string
  name: string
  latin_name: string | null
  category: string | null
  description: string | null
}

type Props = {
  plant: Plant
}

function PlantCard({ plant }: Props) {
  return (
    <Link to={`/plants/${plant.id}`}>
      <div className="rounded-lg bg-white p-5 shadow hover:shadow-lg transition">

        <h2 className="text-2xl font-bold text-green-700">
          {plant.name}
        </h2>

        {plant.latin_name && (
          <p className="italic text-gray-600">
            {plant.latin_name}
          </p>
        )}

        {plant.category && (
          <p className="mt-2">
            🌱 {plant.category}
          </p>
        )}

        {plant.description && (
          <p className="mt-3 text-gray-700">
            {plant.description}
          </p>
        )}

      </div>
    </Link>
  )
}

export default PlantCard