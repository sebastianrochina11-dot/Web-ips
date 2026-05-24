let botonseleccionado = 0;

window.onload = function () {

    document.getElementById("cmdverificar").disabled = true;
    document.getElementById("cmdgenerar").disabled = true;
    document.getElementById("cmdborrar").disabled = true;

    document.getElementById("txtoct1").disabled = true;
    document.getElementById("txtoct2").disabled = true;
    document.getElementById("txtoct3").disabled = true;
    document.getElementById("txtoct4").disabled = true;
    document.getElementById("txtsub").disabled = true;
};

function cmdclaseA_Click(){

    habilitarOctetos();

    botonseleccionado = 1;

    document.getElementById("cmdverificar").disabled = false;
    document.getElementById("cmdclaseB").disabled = true;
    document.getElementById("cmdclaseC").disabled = true;
    document.getElementById("cmdborrar").disabled = false;

    document.getElementById("lbldesde").innerText = "0.0.0.0";
    document.getElementById("lblhasta").innerText = "127.255.255.255";
}

function cmdclaseB_Click(){

    habilitarOctetos();

    botonseleccionado = 2;

    document.getElementById("cmdverificar").disabled = false;
    document.getElementById("cmdclaseA").disabled = true;
    document.getElementById("cmdclaseC").disabled = true;
    document.getElementById("cmdborrar").disabled = false;

    document.getElementById("lbldesde").innerText = "128.0.0.0";
    document.getElementById("lblhasta").innerText = "191.255.255.255";
}

function cmdclaseC_Click(){

    habilitarOctetos();

    botonseleccionado = 3;

    document.getElementById("cmdverificar").disabled = false;
    document.getElementById("cmdclaseA").disabled = true;
    document.getElementById("cmdclaseB").disabled = true;
    document.getElementById("cmdborrar").disabled = false;

    document.getElementById("lbldesde").innerText = "192.0.0.0";
    document.getElementById("lblhasta").innerText = "223.255.255.255";
}

function habilitarOctetos(){
    document.getElementById("txtoct1").disabled = false;
    document.getElementById("txtoct2").disabled = false;
    document.getElementById("txtoct3").disabled = false;
    document.getElementById("txtoct4").disabled = false;
}

function verificarIP(){

    let o1 = parseInt(document.getElementById("txtoct1").value);

    if(isNaN(o1)){
        alert("Ingrese los 4 octetos");
        return;
    }

    if(botonseleccionado === 1 && (o1 < 0 || o1 > 127)){
        alert("No pertenece a Clase A");
        return;
    }

    if(botonseleccionado === 2 && (o1 < 128 || o1 > 191)){
        alert("No pertenece a Clase B");
        return;
    }

    if(botonseleccionado === 3 && (o1 < 192 || o1 > 223)){
        alert("No pertenece a Clase C");
        return;
    }

    alert("IP Verificada");

    bloquearOctetos();
    document.getElementById("cmdgenerar").disabled = false;
    document.getElementById("txtsub").disabled = false;
}


function cmdgenerar_Click() {

    // Obtener valores
    let txtoct1 = parseInt(document.getElementById("txtoct1").value);
    let txtoct2 = parseInt(document.getElementById("txtoct2").value);
    let txtoct3 = parseInt(document.getElementById("txtoct3").value);
    let txtoct4 = parseInt(document.getElementById("txtoct4").value);
    let txtsub  = parseInt(document.getElementById("txtsub").value);

    if (isNaN(txtsub) || txtsub <= 0) {
        alert("Ingrese el número de subredes");
        document.getElementById("txtsub").focus();
        return;
    }

    // ===== CALCULO DE BITS =====
    let bits = 0;
    let b = 7;

    for (let j = 0; j <= 7; j++) {
        let p = Math.pow(2, j);
        if (p >= txtsub) {
            bits = j;
            break;
        } else {
            b = b - 1;
        }
    }

    // ===== HOST POR SUBRED =====
    let s = 0;
    for (let k = 7; k >= bits; k--) {
        s++;
    }

    let s2 = Math.pow(2, s) - 2;

    // ===== SALTO DE SUBRED =====
    let salto = 0;
    let m1 = 8 - bits;

    for (let m = 7; m >= m1; m--) {
        let sa = Math.pow(2, m);
        salto += sa;
    }

    let salto1 = 256 - salto;

    let oc4 = txtoct4;

    // Limpiar listas antes de generar
    limpiarListas();

    // ===== GENERAR SUBREDES =====
    for (let i = 1; i <= txtsub; i++) {

        let ip = i + txtoct4;

        if (ip > 255) {
            alert("EL RANGO LIMITE DE LA IP FUE ALCANZADO");
            break;
        }

        agregarLista("listIP", i);

        let red = txtoct1 + "." + txtoct2 + "." + txtoct3 + "." + oc4;
        agregarLista("listdireccionip", red);

        let primera = txtoct1 + "." + txtoct2 + "." + txtoct3 + "." + (oc4 + 1);
        agregarLista("listMS", primera);

        let ultima = txtoct1 + "." + txtoct2 + "." + txtoct3 + "." + ((oc4 + salto1) - 2);
        agregarLista("listPE", ultima);

        let broadcast = txtoct1 + "." + txtoct2 + "." + txtoct3 + "." + ((oc4 + salto1) - 1);
        agregarLista("listbro", broadcast);

        oc4 += salto1;
    }

    document.getElementById("txtsub").disabled = true;
    document.getElementById("cmdgenerar").disabled = true;
}

function agregarLista(id, valor) {
    let lista = document.getElementById(id);
    let item = document.createElement("option");
    item.text = valor;
    lista.add(item);
}

function limpiarListas() {
    document.getElementById("listIP").innerHTML = "";
    document.getElementById("listdireccionip").innerHTML = "";
    document.getElementById("listMS").innerHTML = "";
    document.getElementById("listPE").innerHTML = "";
    document.getElementById("listbro").innerHTML = "";
}
function borrar(){
    location.reload();
}
function bloquearOctetos() {

    document.getElementById("txtoct1").disabled = true;
    document.getElementById("txtoct2").disabled = true;
    document.getElementById("txtoct3").disabled = true;
    document.getElementById("txtoct4").disabled = true;
}