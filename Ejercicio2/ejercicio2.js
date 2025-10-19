function mostrarMensaje(){
const numero =parseInt(document.getElementById('numero').value);
const numero2 =parseInt(document.getElementById('numero2').value);
const numero3 =parseInt(document.getElementById('numero3').value);

if(numero < numero2 && numero < numero3){   //Comprobamos si el primer número es el menor

    alert(`El numero menor es ` + numero)

}else if(numero2 < numero && numero2 < numero3){    //Comprobamos si el segundo número es el menor
    
    alert(`El numero menor es ` + numero2)

}else{                                          //El tercer numero debe ser el menor

    alert(`El numero menor es ` + numero3)
}
}
console.log(typeof(numero))