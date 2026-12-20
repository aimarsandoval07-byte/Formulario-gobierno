//aqui cogeria el id del formulario y lo guardaria en la variable formulario
let formulario = document.getElementById("registro");

//aqui se definen las funciones de validacion de los campos del formulario
function validarObligatorio(valor) {
  return valor !== "";
}

//funcion para validar la contraseña, debe tener mas de 12 caracteres y contener al menos un numero y un simbolo
function validarPassword(valor) {
  let tieneNumero = /\d/.test(valor);
  let tieneSimbolo = /[!@#%^&*]/.test(valor);
  return valor.length > 12 && tieneNumero && tieneSimbolo;
}

//funcion para validar que las dos contraseñas coindiden
function validarCoinciden(valor1, valor2) {
  return valor1 === valor2;
}

//funcion para validar que la fecha es correcta y que la persona sea mayor de edad, y si no es mayor de edad, devuelve false
function validarFecha(valor) {
  let partes = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/); //esto es una expresion regular que valida que la fecha tenga el formato dd/mm/aaaa
  if (!partes) return false;

  let dia = Number(partes[1]);
  let mes = Number(partes[2]);
  let anio = Number(partes[3]);

  let nacimiento = new Date(anio, mes - 1, dia);
  if (nacimiento.getFullYear() !== anio ||
      nacimiento.getMonth() !== mes - 1 ||
      nacimiento.getDate() !== dia) {
    return false;
  }

  let dieciocho = new Date(anio + 18, mes - 1, dia);
  return dieciocho <= new Date(); // aqui hariamos un array con la fecha de nacimiento y la fecha actual y si la fecha de nacimiento es menor que la fecha actual, devuelve true, sino devuelve false
}

//funcion para validar el DNI, debe tener 8 numeros y una letra al final, y la letra debe ser correcta segun el numero
function validarDNI(valor) {
  if (!/^\d{8}[A-Za-z]$/.test(valor)) return false;
  let letras = "TRWAGMYFPDXBNJZSQVHLCKE";
  let numero = Number(valor.substring(0, 8));
  return valor[8].toUpperCase() === letras[numero % 23]; //aqui se comprueba que la letra del DNI es correcta segun el numero
}

//funcion para validar el NIE, debe empezar por X, Y o Z, seguido de 7 numeros y una letra
function validarNIE(valor) {
  return /^[XYZxyz]\d{7}[A-Za-z]$/.test(valor);
}

//funcion para validar el email, debe tener un formato correcto
function validarEmail(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor); //aqui se comprueba que el email tiene un formato correcto, es decir, que tiene un @ y un . y que no tiene espacios
}

//funcion para validar el telefono, debe tener al menos 9 digitos y empezar por 6, 7, 8, 9 o +
function validarTelefono(valor) {
  return /^(\+\d{9,}|[6-9]\d{8,})$/.test(valor); 
}

//funcion para validar que el checkbox esta marcado
function validarCheck(casilla) {
    return casilla.checked;
}

//Estos getElementById son los que cogen el valor de cada campo del formulario y los guardan en variables
function validarFormulario() {
  let errores = [];

  let nombre = document.getElementById("nombre").value; 
  let apellido1 = document.getElementById("apellido1").value;
  let fecha = document.getElementById("fecha").value;
  let tipoDoc = document.getElementById("tipoDoc").value;
  let documento = document.getElementById("documento").value;
  let clave = document.getElementById("clave").value;
  let clave2 = document.getElementById("clave2").value;
  let soporte = document.getElementById("soporte").value;
  let email = document.getElementById("email").value;
  let email2 = document.getElementById("email2").value;
  let telefono = document.getElementById("telefono").value;
  let declaro = document.getElementById("declaro").checked;
  let consentimiento = document.getElementById("consentimiento").checked;

//estas lineas de codigo son las que validan cada campo del formulario, si hay algun error, se guarda en el array errores y mostraria un alert con todos los errores encontrados
  if (!validarObligatorio(nombre)) {
    errores.push('Debe rellenar el campo "nombre".');
  }

  if (!validarObligatorio(apellido1)) {
    errores.push('Debe rellenar el campo "primer apellido".');
  }

  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(fecha)) {
    errores.push('El formato del campo "fecha de nacimiento" no es correcto, el formato es dd/mm/aaaa.');
  } else if (!validarFecha(fecha)) {
    errores.push("La fecha de nacimiento no es válida o la persona no es mayor de edad.");
  }

  if (tipoDoc === "DNI" && !validarDNI(documento)) {
    errores.push("El DNI no es válido. Consta de 9 caracteres: 8 numéricos y una letra al final.");
  }
  if (tipoDoc === "NIE" && !validarNIE(documento)) {
    errores.push("El NIE no es válido. Debe empezar por X, Y o Z, seguido de 7 números y una letra.");
  }

  if (!validarObligatorio(soporte)) {
    errores.push('El campo "Número de soporte/IDESP/IXESP" es obligatorio.');
  }

  if (!validarObligatorio(clave)) {
    errores.push('Debe rellenar el campo "contraseña".');
  } else if (!validarPassword(clave)) {
    errores.push("La contraseña debe tener más de 12 caracteres y contener al menos un número y un símbolo (!@#%^&*).");
  }

  if (!validarObligatorio(clave2)) {
    errores.push('Debe rellenar el campo "repetir contraseña".');
  } else if (!validarCoinciden(clave, clave2)) {
    errores.push("Las contraseñas no coinciden.");
  }

  if (!validarObligatorio(email)) {
    errores.push('Debe rellenar el campo "Correo electrónico".');
  } else if (!validarEmail(email)) {
    errores.push("La dirección de correo electrónico no tiene un formato correcto.");
  } else if (!validarCoinciden(email, email2)) {
    errores.push("Los correos electrónicos no coinciden.");
  }

  if (!validarObligatorio(telefono)) {
    errores.push('Debe rellenar el campo "Teléfono móvil".');
  } else if (!validarTelefono(telefono)) {
    errores.push("El teléfono móvil debe tener al menos 9 dígitos y empezar por 6, 7, 8, 9 o +.");
  }

  if (!validarCheck(declaro) || !validarCheck(consentimiento)) {
    errores.push('Debe dar su consentimiento, en el apartado "DECLARACIONES", al tratamiento de sus datos de carácter personal.');
  }

  return errores;
}
//aqui se añade un evento al formulario, cuando se envie, se ejecutara la funcion validarFormulario y si hay errores, se mostrara un alert con los errores encontrados
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let errores = validarFormulario();
  
  //si hay errores, se mostrara un alert con los errores encontrados y no se enviara el formulario
  if (errores.length > 0) {
    alert("Errores:\n\n" + errores.join("\n"));
    return;
  }

  if (confirm("¿Está seguro de que desea enviar el formulario?")) {
    formulario.submit();
  }
});