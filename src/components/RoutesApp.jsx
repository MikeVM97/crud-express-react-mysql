import { Outlet, Link } from "react-router-dom"
import "./layout.css"

export default function RoutesApp() {
  return (
    <>
      <nav className="navigation">
        <button>
          <Link to="/database" className="link-router">Base de Datos</Link>
        </button>
        <button>
          <Link to="/admin" className="link-router">Administración</Link>
        </button>
      </nav>
      <hr /><hr />
      <Outlet />
    </>
  )
}