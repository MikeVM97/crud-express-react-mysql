import bodyParser from "body-parser";
import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();

app.use(bodyParser.json());

const connection = mysql.createConnection({
  host: 'localhost',
  database: 'almacen',
  user: 'root',
  password: 'vivancoDB$97'
});

const config = {
  application: {
    cors: {
      server: [
        {
          origin: "http://localhost:3000/",
          credentials: true,
        },
      ],
    },
  },
}

app.use(cors(config.application.cors.server));

app.get("/", function (req, res) {
  const sql = "SELECT * FROM products";
  connection.query(sql, function (err, results) {
    if (err) console.log(err);
    res.send(results);

    // CADA MÉTODO res.algo (ejm: res.send(), res.json(), etc)
    // ES UNA RESPUESTA A LA SOLICITUD DEL CLIENTE
    // SI SE EJECUTA MÁS DE 1, ESTAREMOS ENVIANDO MÚLTIPLES RESPUESTAS PARA UNA SOLICITUD
    // LO QUE CAUSARÁ ERRORES A LA HORA DE LAS PETICIONES
  });
  return;
});

// DELETE FROM products WHERE id = 5;

app.delete("/", (req, res) => {
  const { id } = req.body;

  const sql = `DELETE FROM products WHERE id = ${id}`;

  connection.query(sql, (err) => {
    if (err) throw err;
    res.sendStatus(200);
  });

  return;
});

app.put("/", (req, res) => {

  const response = req.body;

  const sql = `UPDATE products SET categoria = '${response.categoria}', nombre = '${response.nombre}', descripcion_unidad = '${response.descripcion_unidad}', precio_unidad = '${response.precio_unidad}', cantidad_unidad = '${response.cantidad_unidad}', descripcion_docena = '${response.descripcion_docena}', precio_docena = ${response.precio_docena}, cantidad_docena = ${response.cantidad_docena}, descripcion_paquete = '${response.descripcion_paquete}', precio_paquete = '${response.precio_paquete}', cantidad_paquete = '${response.cantidad_paquete}' WHERE id = ${response.id}`;

  connection.query(sql, (err) => {
    if (err) throw err;
    // res.json({"message:": "Updating"});
    res.sendStatus(200);
  });

  return;
});

app.post("/", function (req, res) {
  
  const { id, categoria, nombre, descripcion_unidad, precio_unidad, cantidad_unidad, descripcion_docena, precio_docena, cantidad_docena, descripcion_paquete, precio_paquete, cantidad_paquete } = req.body;

  let values = `(${id}, '${categoria}', '${nombre}', '${descripcion_unidad}', '${precio_unidad}', '${cantidad_unidad}', '${descripcion_docena}', '${precio_docena}', '${cantidad_docena}', '${descripcion_paquete}', '${precio_paquete}', '${cantidad_paquete}')`

  const sql = `INSERT INTO products (id, categoria, nombre, descripcion_unidad, precio_unidad, cantidad_unidad, descripcion_docena, precio_docena, cantidad_docena, descripcion_paquete, precio_paquete, cantidad_paquete) values ${values}`;

  connection.query(sql, function (err) {
    if (err) throw err;
    // res.json({"message:": "Insertion"});
    res.sendStatus(200);
  });

  return;
});

app.listen(3000, function () {
  console.log("listening on port 3000");
  connection.connect(function (err) {
    if (err) throw err;
    console.log("Database connected!");
  });
});