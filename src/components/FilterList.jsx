import { useState, useEffect } from "react";

export default function FilterList() {
  const [articulos, setArticulos] = useState([]);
  const [query, setQuery] = useState("");
  const [option, setOption] = useState("Categoría");
  const [modalIsHidden, setModalIsHidden] = useState(true);
  const [isClicked, setIsClicked] = useState(0);

  useEffect(() => {
    fetch("http://localhost:3000/")
      .then((response) => {
        return response.json();
      })
      .then((articulos) => {
        setArticulos(articulos);
      });
  }, []);

  function handleChange(e) {
    setOption(e.target.value);
  }

  function handleToggleModal(tableId) {
    setModalIsHidden(false);
    setIsClicked(tableId);
  }

  let results;

  if (option === "Categoría") {
    results = filterItemsByCategory(articulos, query);
  } else if (option === "Nombre") {
    results = filterItemsByName(articulos, query);
  }

  return (
    <section className="grid-container">
      <p className="grid-area-1">Filtrar búsqueda por:</p>
      <select className="grid-area-2" value={option} onChange={(e) => handleChange(e)}>
        <option value="Categoría">Categoría</option>
        <option value="Nombre">Nombre</option>
      </select>
      <input
        className="grid-area-3"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <table className="grid-area-4">
        <tbody>
          <tr>
            <th>Id</th>
            <th>Categoría</th>
            <th>Nombre</th>
          </tr>
          {results.map((art) => {
            return (
              <tr
                key={art.id}
                className="tr-toggle-modal"
                onClick={() => handleToggleModal(art.id)}
              >
                <td>{art.id}</td>
                <td>{art.categoria}</td>
                <td>{art.nombre}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="modal-table" hidden={modalIsHidden}>
        <button className="close-modal" onClick={() => setModalIsHidden(true)}>
          <pre>X</pre>
        </button>
        {
          articulos.map(item => {
            if (item.id === isClicked) {
              return (
                <h2 key={item.id} style={{textAlign: 'center'}}>
                  {item.categoria} {item.nombre}
                </h2>
              )
            }
          })
        }
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Precio</th>
              <th>Descripción</th>
              <th>Cantidad</th>
            </tr>
          </thead>
          <tbody>
            {articulos.map((item) => {
              if (item.id === isClicked) {
                return (
                  <>
                    <tr key={item.cantidad_unidad}>
                      <td>Unitario</td>
                      <td>{item.precio_unidad}</td>
                      <td>{item.descripcion_unidad}</td>
                      <td>{item.cantidad_unidad}</td>
                    </tr>
                    <tr key={item.cantidad_docena}>
                      <td>Docena</td>
                      <td>{item.precio_docena}</td>
                      <td>{item.descripcion_docena}</td>
                      <td>{item.cantidad_docena}</td>
                    </tr>
                    <tr key={item.cantidad_paquete}>
                      <td>Paquete</td>
                      <td>{item.precio_paquete}</td>
                      <td>{item.descripcion_paquete}</td>
                      <td>{item.cantidad_paquete}</td>
                    </tr>
                  </>
                );
              }
            })}
          </tbody>
        </table>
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
