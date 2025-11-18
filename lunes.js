const texto =
  "La auténtica aventura de la vida es el aprendizaje y la superación continua, y aunque a veces la ruta parezca oscura, la perseverancia es la llave que abre la puerta a cualquier futuro prometedor";
let vocales = 0;
for (let contador of texto) {
  if (contador === "a") {
    console.log("La cantidad de vocales es: ", vocales);
    vocales++;
  } 
} 
