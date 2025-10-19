function mostrarTablas() {
    this.event.preventDefault();
    const numero = Number(document.getElementById('numero').value);

    if (numero >= 0 && numero <= 10) {
        let tabla = document.getElementById('tabla');
        let tablaMultiplicar = ''; 

        for (let n = 1; n <= numero; n++) {
            tablaMultiplicar += `<div class="tabla-individual">`;
            tablaMultiplicar += `<h3>Tabla del ${n}</h3><ul>`;
            for (let i = 0; i <= 10; i++) {
                tablaMultiplicar += `<li>${n} * ${i} = ${n * i}</li>`;
            }
            tablaMultiplicar += `</ul></div>`;
        }

        tabla.innerHTML = tablaMultiplicar;

    } else {
        alert('El número introducido debe estar entre 0 y 10 (ambos inclusive)');
        document.getElementById("numero").value = '';
    }
}
