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

function menuOperacionesParqueadero() {
    let opcion;

    do {
        opcion = prompt(
            "PARQUEADERO ALEJANDRO\n" +
            "1. Consultar cupos disponibles\n" +
            "2. Calcular tarifa por horas\n" +
            "3. Calcular recargo o descuento\n" +
            "4. Cerrar turno\n\n" +
            "Seleccione una opción:"
        );

        switch (opcion) {
            case "1":
            case "2": {
                const esCupos = opcion === "1";
                const texto = prompt(esCupos
                    ? "Ingrese la cantidad de cupos ocupados:"
                    : "Ingrese la cantidad de horas de parqueo:");

                if (texto === null || texto.trim() === "") {
                    console.log("La entrada no puede estar vacía ni cancelarse.");
                    break;
                }

                const cantidad = Number(texto);

                if (isNaN(cantidad) ||
                    (esCupos
                        ? cantidad < 0 || cantidad > TOTAL_CUPOS
                        : cantidad <= 0)) {
                    console.log("La cantidad ingresada no es válida.");
                    break;
                }

                const resultado = esCupos
                    ? calcularCuposDisponibles(TOTAL_CUPOS, cantidad)
                    : calcularTarifaParqueadero(cantidad, TARIFA_POR_HORA);

                console.log(esCupos
                    ? "Cupos disponibles: " + resultado
                    : "Valor total del parqueo: $" + resultado);
                break;
            }

            case "3": {
                const textoValor = prompt("Ingrese el valor base:");
                const textoPorcentaje = prompt("Ingrese el porcentaje:");
                const tipo = prompt("Ingrese D para descuento o R para recargo:");

                if ([textoValor, textoPorcentaje, tipo].some(
                    dato => dato === null || dato.trim() === ""
                )) {
                    console.log("La información no puede estar vacía ni cancelarse.");
                    break;
                }

                const valor = Number(textoValor);
                const porcentaje = Number(textoPorcentaje);
                const ajuste = tipo.trim().toUpperCase();

                if (isNaN(valor) || isNaN(porcentaje) ||
                    valor < 0 || porcentaje < 0 ||
                    !["D", "R"].includes(ajuste)) {
                    console.log("La información del ajuste no es válida.");
                    break;
                }

                console.log("Valor final del parqueadero: $" +
                    calcularTarifaAjustada(valor, porcentaje, ajuste === "D"));
                break;
            }

            case "4":
                console.log("Turno cerrado. ¡Hasta la próxima!");
                break;

            case null:
                console.log("Menú cancelado.");
                break;

            default:
                console.log("Opción no válida. Intente nuevamente.");
        }

    } while (opcion !== "4" && opcion !== null);
}

function ejecutarSistemaParqueadero() {
    if (autenticarOperador()) {
        menuOperacionesParqueadero();
    } else {
        console.log("El sistema del parqueadero ha finalizado.");
    }
}

ejecutarSistemaParqueadero();