import { useState, useEffect } from "react";

export default function Update() {
  const [productos, setProductos] = useState([]);
  const [query, setQuery] = useState("");
  const [selectValue, setSelectValue] = useState("Categoría");
  const [selectedId, setSelectedId] = useState(null);
  const [editedItem, setEditedItem] = useState({});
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

  async function confirmUpdate() {
    try {
      const response = await fetch("http://localhost:3000/", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editedItem),
      });

      if (response.ok) {
        console.log("Actualización con éxito");
        window.location.reload();
      } else {
        console.log("Error al actualizar la base de datos");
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

  function handleSelect(e) {
    setSelectValue(e.target.value);
  }

  function handleCheckboxChange(id) {
    if (selectedId === id) {
      setSelectedId(null);
      setEditedItem(null);
    } else {
      setSelectedId(id);
      const item = productos.find((producto) => producto.id === id);
      setEditedItem(item);
    }
  }

  function handleInputChange(e, field) {
    setEditedItem((prevItem) => ({
      ...prevItem,
      [field]: e.target.value,
    }));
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
          <select value={selectValue} onChange={(e) => handleSelect(e)}>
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
            {results.map((item) => {
              const isChecked = selectedId === item.id;
              const isDisabled = selectedId !== item.id;
              const keys = Object.keys(item);
              return (
                <tr key={item.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleCheckboxChange(item.id)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      size={3}
                      value={item.id}
                      disabled={true}
                    />
                  </td>
                  {keys.map((key, i) => {
                    if (i === 0) return;
                    return (
                      <td key={i}>
                        <input
                          type="text"
                          value={
                            editedItem && editedItem.id === item.id
                              ? editedItem[key]
                              : item[key]
                          }
                          disabled={isDisabled}
                          onChange={(e) => handleInputChange(e, key)}
                        />
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>

        {selectedId !== null && (
          <div className="add-items-button-wrapper">
            <button onClick={abrirModal}>Modificar Item</button>
          </div>
        )}
      </div>

      <div className={"blur-modal-container " + isHidden}>
        <div className="modal-confirm-items">
          <p>
            ¿ Está seguro(a) que desea modificar el item con el id ={" "}
            {selectedId} ?
          </p>
          <div>
            <button onClick={confirmUpdate}>SI</button>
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
