import { useState } from "react";

const defaultValues = {
  id: "",
  categoria: "",
  nombre: "",
  descripcion_unidad: "",
  precio_unidad: "",
  cantidad_unidad: "",
  descripcion_docena: "",
  precio_docena: "",
  cantidad_docena: "",
  descripcion_paquete: "",
  precio_paquete: "",
  cantidad_paquete: "",
};

export default function Insert() {
  const [data, setData] = useState(defaultValues);
  const [isHidden, setIsHidden] = useState("hidden");

  async function confirmarItems() {
    try {
      const response = await fetch("http://localhost:3000/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        console.log("Inserción exitosa");
        window.location.reload();
      } else {
        console.error("Error al insertar el dato");
      }
    } catch (error) {
      console.error(error);
    }
  }

  function abrirModal() {
    const x =
      data.id.length > 0 && data.categoria.length > 0 && data.nombre.length > 0;
    if (x) {
      setIsHidden("");
    } else {
      return;
    }
  }

  function handleChange(e) {
    const clone = { ...data };
    const target = e.target.name;
    const value = e.target.value;
    clone[target] = value;
    setData(clone);
  }

  const keys = Object.keys(data);

  const invertHidden = isHidden === "hidden" ? "" : "hidden";

  return (
    <section className="insert-item-section">
      <div className={"insert-item-section-wrapper " + invertHidden}>
        <div className="item-container">
          <div className="item-container-heading">
            <h3>Item por Agregar</h3>
          </div>
          <div className="item-container-inputs">
            {
              keys.map((key, index) => {
                return (
                  <div key={index}>
                    <label htmlFor={"insert-" + key}>{key}</label>
                    <input
                      type="text"
                      id={"insert-" + key}
                      name={key}
                      onChange={(e) => handleChange(e)}
                      value={data[key]}
                    />
                  </div>
                );
              })
            }
          </div>
        </div>

        <div className="add-items-button-wrapper">
          <button onClick={abrirModal}>Agregar Item</button>
        </div>
      </div>

      <div className={"blur-modal-container " + isHidden}>
        <div className="modal-confirm-items">
          <p>¿ Está seguro de añadir un nuevo item con el id = {data.id} ?</p>
          <div>
            <button onClick={confirmarItems}>SI</button>
            <button onClick={() => setIsHidden("hidden")}>NO</button>
          </div>
        </div>
      </div>
    </section>
  );
}
