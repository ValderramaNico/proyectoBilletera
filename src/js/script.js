/* LOGIN */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();
    const msg = document.getElementById("msg");

    if (!email || !pass) {
      msg.innerHTML = `<div class="alert alert-danger">Complete todos los campos</div>`;
      return;
    }

    if (email === "billetera@email.com" && pass === "1234") {
      localStorage.setItem("saldo", 4300000);
      localStorage.setItem("movimientos", JSON.stringify([]));
      msg.innerHTML = `<div class="alert alert-success">¡Credenciales correctas!</div>`;
      setTimeout(() => {
        location.href = "menu.html";
      }, 800);
    } else {
      msg.innerHTML = `<div class="alert alert-danger">Credenciales incorrectas</div>`;
    }
  });
}

/* MENU */
const saldoElemento = document.getElementById("saldo");

if (saldoElemento) {
  const saldo = Number(localStorage.getItem("saldo")) || 0;
  saldoElemento.textContent = saldo;
}

function redirigir(pagina) {
  const msg = document.getElementById("mensaje");

  msg.innerHTML = `
    <div class="alert alert-info w-100 text-center">
      Redirigiendo a ${pagina.replace(".html", "")}...
    </div>
  `;

  setTimeout(() => {
    location.href = pagina;
  }, 800);
}


/* DEPOSITO */
const depositoForm = document.getElementById("depositoForm");

if (depositoForm) {
  let saldo = Number(localStorage.getItem("saldo")) || 0;
  document.getElementById("saldoActual").textContent = saldo;

  depositoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const monto = Number(document.getElementById("monto").value);

    if (monto <= 0) {
      alert("Monto inválido");
      return;
    }

    saldo += monto;
    localStorage.setItem("saldo", saldo);

    const movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

    movimientos.push({ tipo: "deposito", monto });

    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    document.getElementById("alert-container").innerHTML = `
      <div class="alert alert-success">
        Depósito realizado por $${monto}
      </div>
    `;

    setTimeout(() => {
      location.href = "menu.html";
    }, 2000);
  });
}

/* ENVÍO */
const listaContactos = document.getElementById("listaContactos");
const enviarBtn = document.getElementById("enviarBtn");
const mensaje = document.getElementById("mensajeEnvio");

if (listaContactos) {
  let contactos = [
    { nombre: "Juan Pérez", alias: "juan.mp" },
    { nombre: "Ana López", alias: "ana.lopez" },
    { nombre: "Carlos Díaz", alias: "carlos.dz" },
  ];

  let contactoSeleccionado = null;

  function agregarContactoALaLista(contacto) {
    const li = document.createElement("li");
    li.className = "list-group-item list-group-item-action";
    li.textContent = `${contacto.nombre} (${contacto.alias})`;

    li.addEventListener("click", () => {
      contactoSeleccionado = contacto;
      enviarBtn.classList.remove("d-none");

      document
        .querySelectorAll("#listaContactos .list-group-item")
        .forEach((item) => item.classList.remove("active"));

      li.classList.add("active");
    });

    listaContactos.appendChild(li);
  }

  contactos.forEach(agregarContactoALaLista);

  enviarBtn.addEventListener("click", () => {
    const monto = Number(document.getElementById("montoEnvio").value);
    let saldo = Number(localStorage.getItem("saldo"));

    if (monto <= 0 || monto > saldo) {
      alert("Monto inválido");
      return;
    }
    saldo -= monto;
    localStorage.setItem("saldo", saldo);

    const movimientos = JSON.parse(localStorage.getItem("movimientos"));
    movimientos.push({
      tipo: "envio",
      detalle: contactoSeleccionado.nombre,
      monto,
    });
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    mensaje.innerHTML = `
    <div class="alert alert-success">
      Envío realizado con éxito
    </div>
  `;
    setTimeout(() => {
      location.href = "menu.html";
    }, 2000);
  });

  /* NUEVO CONTACTO */
  const btnNuevoContacto = document.getElementById("btnNuevoContacto");
  const formContacto = document.getElementById("formContacto");

  btnNuevoContacto.addEventListener("click", () => {
    formContacto.classList.toggle("d-none");
  });

  document.getElementById("guardarContacto").addEventListener("click", () => {
    const nombre = document.getElementById("nombreContacto").value.trim();
    const alias = document.getElementById("aliasContacto").value.trim();
    const msg = document.getElementById("msgContacto");

    if (!nombre || !alias) {
      msg.innerHTML = `<div class="alert alert-danger">Complete los campos</div>`;
      return;
    }

    const nuevoContacto = { nombre, alias };
    contactos.push(nuevoContacto);
    agregarContactoALaLista(nuevoContacto);

    msg.innerHTML = `<div class="alert alert-success">Contacto agregado</div>`;
    formContacto.classList.add("d-none");
  });

  document.getElementById("cancelarContacto").addEventListener("click", () => {
    formContacto.classList.add("d-none");
  });
}

/* MOVIMIENTOS */
const lista = document.getElementById("lista");
const filtro = document.getElementById("filtro");

if (lista) {
  const movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

  function mostrarMovimientos(tipo) {
    lista.innerHTML = "";

    movimientos
      .filter((transaccion) => tipo === "todos" || transaccion.tipo === tipo)
      .forEach((transaccion) => {
        const li = document.createElement("li");
        li.className = "list-group-item";

        if (transaccion.tipo === "deposito") {
          li.textContent = `Depósito +$${transaccion.monto}`;
        } else {
          li.textContent = `Envío a ${transaccion.detalle} - $${transaccion.monto}`;
        }

        lista.appendChild(li);
      });
  }

  mostrarMovimientos("todos");

  filtro.addEventListener("change", () => mostrarMovimientos(filtro.value));
}

