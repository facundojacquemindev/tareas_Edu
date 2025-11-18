/*
Escenario:
Debes supervisar la realización de 10 tareas a lo largo de una semana de 5 días hábiles.

Instrucciones: 
- Simula el paso de los 5 días de la semana. Por cada día, debes intentar completar entre 2 o 3 de las 10 tareas pendientes. 
- Regla Especial del Día 3: Si llega el Día 3, simula que tomas un día de descanso. Ese día no debes realizar ninguna tarea y pasas directamente al día siguiente. 
- Meta Cumplida: Si en algún momento, la cantidad de tareas pendientes llega a cero (0) o menos, debes detener el proceso inmediatamente, aunque no hayas llegado al final del quinto día. 
- Reporte: Al final de cada día que trabajes, informa en voz alta el número del día y cuántas tareas en total has completado hasta ese momento.
- Resumen Final: Una vez que la semana termine (o se detenga el proceso), anuncia el total final de tareas completadas.

El objetivo es practicar cómo moverte entre los días, saltarte un día específico, y saber cuándo detenerte por haber cumplido tu objetivo.
*/
//Solo son 5 días de la semana.
//Entre 2 o 3 tareas por días.
//El miércoles se descansa.

let tareasCumplidas = 10;
let diasSemana = 3;
for (let dia = 3; dia <= tareasCumplidas; dia++) {
  if(dia === 3){
    console.log("Hoy descansamos");
  }
  console.log("Las tareas realizadas son: ", dia);
} 
console.log("¡Hemos finalizado todas las tareas!")