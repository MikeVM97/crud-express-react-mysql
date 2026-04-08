import { Outlet, Link } from "react-router-dom"

export default function RoutesCrud() {
  return (
    <>
      <nav className="navigation">
        <button>
          <Link to="/admin/insert" className="link-router">Crear item</Link>
        </button>
        <button>
          <Link to="/admin/update" className="link-router">Actualizar item</Link>
        </button>
        <button>
          <Link to="/admin/delete" className="link-router">Eliminar item</Link>
        </button>
      </nav>
      <hr /><hr />
      <Outlet />
    </>
  )
}