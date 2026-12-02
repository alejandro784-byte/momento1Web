const PARQUEADERO_ALEJANDRO = {
    contrasena: "1311parking",
    operador: "parqueadero_alejandro"
};

const MAXIMO_INTENTOS = 3;
const TOTAL_CUPOS = 40;
const TARIFA_POR_HORA = 4500;

function autenticarOperador() {
    for (let intento = 0; intento < MAXIMO_INTENTOS; intento++) {
        const operador = prompt("Ingrese su usuario:");
        const contrasena = prompt("Ingrese su contraseña:");

        if (operador === PARQUEADERO_ALEJANDRO.operador &&
            contrasena === PARQUEADERO_ALEJANDRO.contrasena) {
            console.log("¡Bienvenido " + operador + "!");
            return true;
        }

        console.log("Usuario o contraseña incorrectos.");
        console.log("Intentos restantes: " + (MAXIMO_INTENTOS - intento - 1));
    }

    console.log("Acceso denegado. Se superó el máximo de intentos.");
    return false;
} 

const calcularCuposDisponibles = (total, ocupados) => total - ocupados;

const calcularTarifaParqueadero = (horas, tarifa) => horas * tarifa;

const calcularTarifaAjustada = (valor, porcentaje, descuento) =>
    valor + (descuento ? -1 : 1) * (valor * porcentaje / 100);