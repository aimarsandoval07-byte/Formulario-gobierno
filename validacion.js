let formulario = document.getElementById("registro");

function validarObligatorio(valor) {
  return valor !== "";
}

function validarPassword(valor) {
  let tieneNumero = /\d/.test(valor);
  let tieneSimbolo = /[!@#%^&*]/.test(valor);
  return valor.length > 12 && tieneNumero && tieneSimbolo;
}

function validarCoinciden(valor1, valor2) {
  return valor1 === valor2;
}

function validarFecha(valor) {
  let partes = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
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
  return dieciocho <= new Date();
}

function validarDNI(valor) {
  if (!/^\d{8}[A-Za-z]$/.test(valor)) return false;
  let letras = "TRWAGMYFPDXBNJZSQVHLCKE";
  let numero = Number(valor.substring(0, 8));
  return valor[8].toUpperCase() === letras[numero % 23];
}

function validarNIE(valor) {
  return /^[XYZxyz]\d{7}[A-Za-z]$/.test(valor);
}

function validarEmail(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor);
}

function validarTelefono(valor) {
  return /^(\+\d{9,}|[6-9]\d{8,})$/.test(valor);
}

function validarCheck(marcada) {
  return marcada === true;
}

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

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let errores = validarFormulario();

  if (errores.length > 0) {
    alert("Errores:\n\n" + errores.join("\n"));
    return;
  }

  if (confirm("¿Está seguro de que desea enviar el formulario?")) {
    formulario.submit();
  }
});