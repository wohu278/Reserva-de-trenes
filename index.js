//Función para reservar asiento
function reservar() {
    //Número aleatorio de pasajeros entre 1 y 200
    const pasajeros = Math.floor(Math.random() * 200) + 1;

    //Probabilidades de cada tipo de asiento
    let probNormal = 0.6;
    let prob4 = 0.25
    let probXL4 = 0.1
    let probXL = 0.05

    //Ajustar probabilidades según el número de pasajeros
    const factor = pasajeros / 200;

    //Aumentar la probabilidad de asientos normales y reducir las demás
    probNormal += factor * 0.1
    prob4 -= factor * 0.05
    probXL4 -= factor * 0.03
    probXL -= factor * 0.02

    //Normalizar las probabilidades para que sumen 1
    const total = probNormal + prob4 + probXL4 + probXL;

    // Normalizar
    probNormal /= total;
    prob4 /= total;
    probXL4 /= total;
    probXL /= total;

    //Seleccionar asiento basado en las probabilidades ajustadas
    const rand = Math.random();

    // Determinar el tipo de asiento basado en las probabilidades acumuladas
    let asiento;
    if (rand < probNormal) { 
        asiento = "Asiento Normal";
    }
    else if (rand < probNormal + prob4) {
        asiento = "Asiento en mesa de 4";
    }
    else if (rand < probNormal + prob4 + probXL4) {
        asiento = "Asiento XL en mesa de 4";
    }
    else {
        asiento = "Asiento XL individual";
    }

    //Número de asiento aleatorio entre 1 y 600
    const numeroAsiento = Math.floor(Math.random() * 600) + 1;

    //Ocultar el main
    const main = document.getElementById("main").style.display = 'none'

    //Ver el resultado
    document.getElementById("resultado").innerText = `Has reservado el ${asiento} número ${numeroAsiento}. \nPasajeros actuales: ${pasajeros}`;
    

}