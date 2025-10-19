function calcular(){
    
    const numero=document.getElementById('numero').value;

    let suma=0;

    if(isNaN(numero)){  //comprobamos que si se trate de un número

        alert(`Debes introducir un número`)

    }else{

        for(let i=0; i<=numero; i++){ //sumamos todos los numeros desde el 1 hasta el número introducido
            suma +=i;
        }
        alert(suma)
    }
}