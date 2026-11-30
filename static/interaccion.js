"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const otraMision = document.querySelector("[data-mision-url]");
  if (otraMision) {
    let cargando = false;
    otraMision.addEventListener("click", async (evento) => {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
      evento.preventDefault();
      if (cargando) return;
      cargando = true;
      otraMision.setAttribute("aria-busy", "true");
      try {
        const respuesta = await fetch(otraMision.dataset.misionUrl);
        if (!respuesta.ok) throw new Error("No se pudo cargar la misión");
        const mision = await respuesta.json();
        const texto = document.querySelector(".texto-mision");
        texto.querySelector("h1").textContent = mision.titulo;
        texto.querySelector("p").textContent = mision.mensaje;
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          texto.animate([{ opacity: .4, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], 240);
        }
      } catch {
        window.location.assign(otraMision.href);
      } finally {
        cargando = false;
        otraMision.removeAttribute("aria-busy");
      }
    });
  }

  const avance = document.querySelector("[data-avance-reto]");
  if (avance) {
    const formulario = avance.closest("form");
    const barra = avance.querySelector("progress");
    const contador = avance.querySelector("span");
    const preguntas = [...formulario.querySelectorAll("[data-pregunta]")];
    const anterior = formulario.querySelector("[data-anterior]");
    const siguiente = formulario.querySelector("[data-siguiente]");
    const enviar = formulario.querySelector("[type=submit]");
    let paso = 0;
    const mostrarPaso = (enfocar = false) => {
      preguntas.forEach((pregunta, indice) => {
        pregunta.hidden = indice !== paso;
      });
      anterior.hidden = paso === 0;
      siguiente.hidden = paso === preguntas.length - 1;
      enviar.hidden = !siguiente.hidden;
      if (enfocar) {
        const titulo = preguntas[paso].querySelector("legend");
        titulo.tabIndex = -1;
        titulo.focus();
      }
    };
    anterior.addEventListener("click", () => {
      paso -= 1;
      mostrarPaso(true);
    });
    siguiente.addEventListener("click", () => {
      if (!preguntas[paso].querySelector("input").reportValidity()) return;
      paso += 1;
      mostrarPaso(true);
    });
    const actualizar = () => {
      barra.value = formulario.querySelectorAll("input[type=radio]:checked").length;
      contador.textContent = `${barra.value}/${barra.max}`;
    };
    formulario.addEventListener("change", actualizar);
    window.addEventListener("pageshow", actualizar);
    actualizar();
    mostrarPaso();
    avance.hidden = false;
  }

  const filtros = document.querySelector("[data-filtros]");
  if (filtros) {
    const publicaciones = [...document.querySelectorAll("[data-publicacion]")];
    const botones = [...filtros.querySelectorAll("button")];
    const vacio = document.querySelector("[data-filtro-vacio]");
    botones.forEach((boton) => {
      boton.addEventListener("click", () => {
        botones.forEach((opcion) => opcion.setAttribute("aria-pressed", String(opcion === boton)));
        publicaciones.forEach((tarjeta) => {
          tarjeta.hidden = Boolean(boton.dataset.filtro) && tarjeta.dataset.publicacion !== boton.dataset.filtro;
        });
        vacio.hidden = publicaciones.some((tarjeta) => !tarjeta.hidden);
      });
    });
    filtros.hidden = false;
  }

  const campos = ["titulo", "categoria", "ubicacion", "descripcion"];
  document.querySelectorAll("[data-ejemplo-titulo]").forEach((boton) => {
    boton.addEventListener("click", () => {
      const valores = [
        boton.dataset.ejemploTitulo,
        boton.dataset.ejemploCategoria,
        boton.dataset.ejemploUbicacion,
        boton.dataset.ejemploDescripcion,
      ];
      campos.forEach((id, indice) => {
        const campo = document.getElementById(id);
        if (campo) campo.value = valores[indice];
      });
      document.getElementById("titulo")?.focus();
    });
  });

  const tipo = document.getElementById("tipo");
  const bloqueEvento = document.querySelector("[data-campos-evento]");
  if (tipo && bloqueEvento) {
    const fecha = document.getElementById("fecha_evento");
    const lugar = document.getElementById("lugar");
    const actualizarCampos = () => {
      const esEvento = tipo.value === "Evento";
      bloqueEvento.hidden = !esEvento;
      if (fecha) fecha.required = esEvento;
      if (lugar) lugar.required = esEvento;
    };
    tipo.addEventListener("change", actualizarCampos);
    actualizarCampos();
  }
});


document.querySelectorAll("[data-acierto]").forEach(boton => {
  boton.onclick = () => {
    const juego = boton.closest("[data-practica]");
    const salida = juego.querySelector("[role=status]");
    salida.textContent = boton.dataset.acierto === "1"
      ? "¡Acertaste! Juega el reto para sumar puntos a tu facultad."
      : "La mejor opción es «" + salida.dataset.solucion + "».";
    juego.querySelectorAll("button").forEach(b => b.disabled = true);
  };
});

const planes = [...document.querySelectorAll("[data-plan]")];
const categoriaAgenda = document.querySelector("#categoria-agenda");
if (categoriaAgenda) {
  const vista = document.querySelector("#vista-agenda");
  const filtrar = () => {
    for (const plan of planes) {
      const guardado = plan.querySelector("[data-guardar]").getAttribute("aria-pressed") === "true";
      plan.hidden = (categoriaAgenda.value !== "Todas" && categoriaAgenda.value !== plan.dataset.tipo)
        || (vista.value === "horas" && Number(plan.dataset.horas) === 0)
        || (vista.value === "guardado" && !guardado);
    }
    document.querySelector("#sin-planes").hidden = planes.some(p => !p.hidden);
  };
  for (const plan of planes) {
    const clave = "jaguar.plan." + plan.dataset.plan;
    const boton = plan.querySelector("[data-guardar]");
    const marcar = activo => {
      boton.setAttribute("aria-pressed", String(activo));
      boton.textContent = activo ? "✓ Guardado" : "Me interesa";
    };
    try { marcar(localStorage.getItem(clave) === "1"); } catch {}
    boton.onclick = () => {
      const activo = boton.getAttribute("aria-pressed") !== "true";
      marcar(activo);
      try { localStorage.setItem(clave, activo ? "1" : "0"); } catch {}
      filtrar();
    };
    plan.querySelector("[data-compartir]").onclick = async () => {
      const texto = [plan.querySelector("h2"),plan.querySelector(".meta"),plan.querySelector("strong")].map(el => el.textContent).join(" · ");
      try {
        if (navigator.share) await navigator.share({text:texto});
        else { await navigator.clipboard.writeText(texto); plan.querySelector("output").textContent = "Invitación copiada"; }
      } catch (e) { if (e.name !== "AbortError") plan.querySelector("output").textContent = texto; }
    };
  }
  categoriaAgenda.onchange = vista.onchange = filtrar;
  filtrar();
}

const nextFactBtn = document.getElementById("next-fact");
if (nextFactBtn) {
  const facts = [
    {
      stat: "2,700 L",
      title: "El agua invisible de una sola playera de algodón",
      body: "Equivale aproximadamente al agua que bebe una persona durante 2 años y medio. Cuidar y alargar la vida útil de tu ropa ahorra más agua que duchas cortas durante meses.",
      tag: "Tema: Huella hídrica",
    },
    {
      stat: "−4 °C",
      title: "Aire acondicionado natural bajo la copa de un árbol",
      body: "Las áreas verdes urbanas pueden reducir entre 2 °C y 4 °C la temperatura del suelo y edificios cercanos gracias a la sombra y la evapotranspiración.",
      tag: "Tema: Islas de calor",
    },
    {
      stat: "95 %",
      title: "Energía que ahorra reciclar una lata de aluminio",
      body: "Fabricar una lata a partir de aluminio reciclado consume 95% menos energía que extraer y procesar bauxita nueva. Una lata puede volver a las tiendas en ~60 días.",
      tag: "Tema: Economía circular",
    },
    {
      stat: "1 gota/s",
      title: "Un grifo goteando desperdicia hasta 30 litros al día",
      body: "Una fuga pequeña casi imperceptible suma más de 10,000 litros al año: suficiente para llenar más de 50 tinacos domésticos pequeños.",
      tag: "Tema: Uso del agua",
    },
  ];
  let factIdx = 0;
  nextFactBtn.addEventListener("click", () => {
    factIdx = (factIdx + 1) % facts.length;
    const f = facts[factIdx];
    document.getElementById("fact-counter").textContent = `${factIdx + 1} / ${facts.length}`;
    document.getElementById("fact-stat").textContent = f.stat;
    document.getElementById("dato-titulo").textContent = f.title;
    document.getElementById("fact-body").textContent = f.body;
    document.getElementById("fact-tag").textContent = f.tag;
  });
}

const objetoBtns = [...document.querySelectorAll("[data-objeto]")];
if (objetoBtns.length) {
  const objetos = {
    botella: {
      title: "Una botella de plástico tarda hasta 450 años en fragmentarse",
      desc: "En realidad no desaparece: se convierte en microplásticos que terminan en suelos y ríos. Usar termo reutilizable durante un semestre evita más de 90 envases desechables.",
      metric: "450 años",
      label: "en el ambiente",
    },
    cafe: {
      title: "El vaso desechable combina papel y plástico difícil de separar",
      desc: "Aunque parece solo cartón, su recubrimiento plástico interior impide reciclarlo como papel normal. Llevar taza o termo elimina ese residuo al instante.",
      metric: "20 min",
      label: "de uso promedio",
    },
    arbol: {
      title: "Un árbol maduro puede absorber alrededor de 22 kg de CO₂ al año",
      desc: "Además de capturar carbono, filtra partículas suspendidas en el aire, retiene agua de lluvia en el suelo y da refugio a polinizadores urbanos.",
      metric: "22 kg/año",
      label: "de CO₂ capturado",
    },
    nube: {
      title: "El almacenamiento en la nube también consume electricidad y agua",
      desc: "Los centros de datos funcionan 24/7 y necesitan sistemas de enfriamiento. Borrar archivos duplicados, spam y copias innecesarias reduce la carga energética.",
      metric: "24/7",
      label: "centros de datos",
    },
  };
  objetoBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      objetoBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const o = objetos[btn.dataset.objeto];
      document.getElementById("objeto-titulo").textContent = o.title;
      document.getElementById("objeto-desc").textContent = o.desc;
      document.getElementById("objeto-metrica").textContent = o.metric;
      document.getElementById("objeto-etiqueta").textContent = o.label;
    });
  });
}

const carrerasDataEl = document.getElementById("carreras-por-facultad");
const facultadSelect = document.getElementById("facultad");
const carreraSelect = document.getElementById("carrera");
if (carrerasDataEl && facultadSelect && carreraSelect) {
  const carrerasPorFacultad = JSON.parse(carrerasDataEl.textContent || "{}");
  const actualizarCarreras = (preservar = false) => {
    const facultad = facultadSelect.value;
    const lista = carrerasPorFacultad[facultad] || [];
    const previa = preservar ? (carreraSelect.dataset.carreraSeleccionada || carreraSelect.value) : "";
    carreraSelect.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = lista.length ? "Selecciona tu carrera" : "Selecciona primero una facultad";
    carreraSelect.appendChild(placeholder);
    for (const carrera of lista) {
      const opcion = document.createElement("option");
      opcion.value = carrera;
      opcion.textContent = carrera;
      if (carrera === previa) opcion.selected = true;
      carreraSelect.appendChild(opcion);
    }
    carreraSelect.disabled = lista.length === 0;
  };
  facultadSelect.addEventListener("change", () => actualizarCarreras(false));
  actualizarCarreras(true);
}

const miniRetoForm = document.querySelector("[data-mini-reto]");
if (miniRetoForm) {
  const preguntas = [...miniRetoForm.querySelectorAll("[data-mini-pregunta]")];
  const avanceBox = miniRetoForm.querySelector("[data-mini-avance]");
  const barra = avanceBox.querySelector("progress");
  const textoPaso = avanceBox.querySelector("[data-mini-paso]");
  const textoPuntos = avanceBox.querySelector("[data-mini-puntos]");
  const btnSiguiente = miniRetoForm.querySelector("[data-mini-siguiente]");
  const btnEnviar = miniRetoForm.querySelector("[data-mini-enviar]");
  let paso = 0;
  let puntos = 0;
  let respondidas = 0;

  const mostrarPregunta = () => {
    preguntas.forEach((fs, idx) => {
      fs.hidden = idx !== paso;
    });
    textoPaso.textContent = `Pregunta ${paso + 1} de ${preguntas.length}`;
    const yaRespondida = preguntas[paso].dataset.respondida === "1";
    const esUltima = paso === preguntas.length - 1;
    btnSiguiente.hidden = esUltima || !yaRespondida;
    btnEnviar.hidden = !(esUltima && yaRespondida);
  };

  preguntas.forEach((fs) => {
    const correcta = fs.dataset.correcta;
    const feedback = fs.querySelector(".mini-reto-feedback");
    const opciones = [...fs.querySelectorAll(".opcion")];
    const textoCorrecto = opciones[Number(correcta)].querySelector("span").textContent;

    fs.addEventListener("change", (ev) => {
      if (fs.dataset.respondida === "1") return;
      fs.dataset.respondida = "1";
      respondidas += 1;
      barra.value = respondidas;

      const elegida = ev.target.value;
      const labelElegido = ev.target.closest(".opcion");
      const labelCorrecto = opciones[Number(correcta)];
      labelCorrecto.classList.add("opcion-correcta");

      if (elegida === correcta) {
        puntos += 2;
        feedback.textContent = "✓ ¡Correcto! +2 puntos para tu facultad.";
        feedback.className = "mini-reto-feedback es-correcta";
      } else {
        labelElegido.classList.add("opcion-incorrecta");
        feedback.textContent = `✕ No era esa. Respuesta correcta: «${textoCorrecto}».`;
        feedback.className = "mini-reto-feedback es-incorrecta";
      }
      feedback.hidden = false;
      textoPuntos.textContent = `${puntos} pts acumulados`;
      mostrarPregunta();
    });
  });

  btnSiguiente.addEventListener("click", () => {
    if (paso < preguntas.length - 1) {
      paso += 1;
      mostrarPregunta();
    }
  });

  avanceBox.hidden = false;
  mostrarPregunta();
}
