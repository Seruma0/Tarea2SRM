let contador = 0; 
let suma = 0;

function calcular() {

  const numero = Number(document.getElementById("numero").value);

  suma += numero; //sumamos los números
  contador++; //actualizamos el contador de números introducidos

  if (suma >= 100) { //cuando la suma sea mayor que 100 

    alert(
      `El total acumulado es: ${suma}. Has introducido ${contador} números.`
    );
    suma = 0;
    contador = 0;
  }
}
