function mostrarMensaje() { //Creamos una función
  const nombre = document.getElementById("nombre").value; //Constante para el nombre
  const edad = parseInt(document.getElementById("edad").value); //Constante para la edad
  if (!nombre || isNaN(edad)) { //Comprobamos que se haya rellenado el campo nombre y la edad contenga un número
    alert("Por favor, rellena tu nombre y tu edad.");
    return;
  }
  if (edad >= 18) { //comprobamos si es mayor de edad
    alert(`Hola ${nombre}, tienes ${edad} años, eres mayor de edad.`);
  } else { //si es menor de edad
    alert(`Hola ${nombre}, tienes ${edad} años, eres menor de edad.`);
  }
}
