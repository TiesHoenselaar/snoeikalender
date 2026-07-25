import { NavLink } from 'react-router-dom'

function Navbar() {

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded ${
      isActive
        ? 'bg-green-700 text-white'
        : 'text-green-800 hover:bg-green-100'
    }`

  return (
    <nav className="bg-white shadow p-4">

      <div className="flex gap-4 items-center">

        <h1 className="font-bold text-xl text-green-700 mr-5">
          🌱 Snoeikalender
        </h1>

        <NavLink
          to="/"
          className={linkClass}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/plants"
          className={linkClass}
        >
          Planten
        </NavLink>

        <NavLink
          to="/calendar"
          className={linkClass}
        >
          Kalender
        </NavLink>

      </div>

    </nav>
  )
}

export default Navbar