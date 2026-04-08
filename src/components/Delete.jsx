import { useState, useEffect } from "react";

export default function Delete() {
  const [productos, setProductos] = useState([]);
  const [query, setQuery] = useState("");
  const [selectValue, setSelectValue] = useState("Categoría");
  const [selectedId, setSelectedId] = useState(null);
  const [isHidden, setIsHidden] = useState("hidden");

  useEffect(() => {
    fetch("http://localhost:3000/")
      .then((response) => {
        return response.json();
      })
      .then((productos) => {
        setProductos(productos);
      });
  }, []);

  async function confirmDelete() {
    try {
      const response = await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: selectedId }),
      });

      if (response.ok) {
        console.log("Item eliminado con éxito");
        window.location.reload();
      } else {
        console.log("Error al eliminar item de la base de datos");
      }
    } catch (error) {
      console.log(error);
    }
  }

  let results;

  if (selectValue === "Categoría") {
    results = filterItemsByCategory(productos, query);
  } else if (selectValue === "Nombre") {
    results = filterItemsByName(productos, query);
  }

  function handleCheckboxChange(id) {
    if (selectedId === id) {
      setSelectedId(null);
    } else {
      setSelectedId(id);
    }
  }

  function abrirModal() {
    if (selectedId !== null) {
      setIsHidden("");
    } else {
      return;
    }
  }

  let invertHidden = isHidden === "hidden" ? "" : "hidden";

  return (
    <section className="update-items-section">
      <div className={"update-items-section-wrapper " + invertHidden}>
        <div className="filter-by">
          <h2>Filtrar búsqueda por:</h2>
          <select value={selectValue} onChange={(e) => setSelectValue(e.target.value)}>
            <option value="Categoría">Categoría</option>
            <option value="Nombre">Nombre</option>
          </select>
        </div>

        <input
          className="input-filter-by"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <table className="table-update">
          <tbody>
            <tr>
              <th></th>
              <th>Id</th>
              <th>Categoría</th>
              <th>Nombre</th>
              <th>Descripcion Unidad</th>
              <th>Precio Unidad</th>
              <th>Cantidad Unidad</th>
              <th>Descripcion Docena</th>
              <th>Precio Docena</th>
              <th>Cantidad Docena</th>
              <th>Descripcion Paquete</th>
              <th>Precio Paquete</th>
              <th>Cantidad Paquete</th>
            </tr>
            {results.map((item, index) => {
              // ["id", "categoria", "nombre", etc...]
              const keys = Object.keys(item);
              return (
                <tr key={index}>
                  <td>
                    <input
                      type="checkbox"
                      onChange={() => handleCheckboxChange(item.id)}
                    />
                  </td>
                  {
                    keys.map((key, i) => {
                      return (
                        <td key={i}>
                          <input
                            type="text"
                            value={item[key]}
                            disabled={true}
                          />
                        </td>
                      )
                    })
                  }
                </tr>
              );
            })}
          </tbody>
        </table>

        {selectedId !== null && (
          <div className="add-items-button-wrapper">
            <button onClick={abrirModal}>Eliminar Item</button>
          </div>
        )}
      </div>

      <div className={"blur-modal-container " + isHidden}>
        <div className="modal-confirm-items">
          <p>
            ¿ Está seguro(a) que desea eliminar el item con el id = {selectedId} ?
          </p>
          <div>
            <button onClick={confirmDelete}>SI</button>
            <button onClick={() => setIsHidden("hidden")}>NO</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function filterItemsByCategory(items, query) {
  query = query.toLowerCase();
  return items.filter((item) =>
    item.categoria
      .split(" ")
      .some((word) => word.toLowerCase().startsWith(query))
  );
}

function filterItemsByName(items, query) {
  query = query.toLowerCase();
  return items.filter((item) =>
    item.nombre.split(" ").some((word) => word.toLowerCase().startsWith(query))
  );
}