const express = require("express");
const cors = require("cors");
const app = express();
const controller = {};
import connection from "./dbConnection/connection.js";

//app.use(cors({
  //origin: "mongodb://localhost:27017"
//}))

controller.index = async(req, res) => {
  try{
    const title = "Prueba de conexión a MongoDB";
    await connection();
    console.log("Conexión a la base de datos exitosa");
    res.render('index', { title });
  }catch(error){
    console.error("Error de conexión a la base de datos:", error);
  }
}

module.exports = controller;

app.use(express.json()); 

let empleados = [
  { id: 1, nombre: "Juan Pérez", puesto: "Desarrollador" },
  { id: 2, nombre: "María López", puesto: "Diseñadora" }
];


app.get("/", (req, res) => {
  res.json(empleados);
});


app.get("/empleados/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const empleado = empleados.find(emp => emp.id === id);
  if (empleado) {
    res.json(empleado);
  } else {
    res.status(404).json({ error: "Empleado no encontrado" });
  }
});

//Agregar un nuevo empleado izannohayclave123123  mongodb+srv://dbUser:izannohayclave123123@cluster0.sao4mos.mongodb.net/
app.post("/empleados", (req, res) => {
  const nuevo = {
    id: empleados.length + 1,
    nombre: req.body.nombre,
    puesto: req.body.puesto
  };
  empleados.push(nuevo);
  res.status(201).json(nuevo);
});

//Actualizar un empleado
app.put("/empleados/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const empleado = empleados.find(emp => emp.id === id);
  if (empleado) {
    empleado.nombre = req.body.nombre || empleado.nombre;
    empleado.puesto = req.body.puesto || empleado.puesto;
    res.json(empleado);
  } else {
    res.status(404).json({ error: "Empleado no encontrado" });
  }
});

//Eliminar un empleado
app.delete("/empleados/:id", (req, res) => {
  const id = parseInt(req.params.id);
  empleados = empleados.filter(emp => emp.id !== id);
  res.json({ message: "Empleado eliminado" });
});

//Arrancar servidor
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
