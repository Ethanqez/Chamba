db = db.getSiblingDB("base01"); // Crear o usar la base de datos "mi_base"

db.createCollection("usuarios"); // Crear colección "usuarios"

db.usuarios.insertMany([
  { nombre: "Pedro Sanchez", edad: 33, correo: "pedro@example.com" },
  { nombre: "Ana", edad: 30, correo: "ana@example.com" },
  { nombre: "Luis", edad: 28, correo: "luis@example.com" }
]);