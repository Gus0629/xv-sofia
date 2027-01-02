const $ = (id) => document.getElementById(id);
const crear = (tag, props = {}, ...hijos) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...hijos.filter(Boolean));
  return el;
};
const cuerpo = document.body;
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const POR_CONFIRMAR = "Por confirmar";

/* ---------- Sobre ---------- */
const video = $("video");
let estado = "cerrado", vigia;
cuerpo.classList.add("cerrado");
$("invitacion").inert = true;
history.scrollRestoration = "manual";
scrollTo(0, 0);

// La SV de la portada empieza justo encima de la SV con la que termina el video y de ahí se mueve a su lugar.
// SV: centro y ancho de esas iniciales en el último cuadro; si se cambia un video, hay que volver a medirlas.
const VIDEOS = {
  vertical: { src: "apertura.mp4?v=50", ancho: 720, alto: 1280, sv: { x: 359.5, y: 463, ancho: 127 }, duracion: 2600, espera: .4 },
  horizontal: { src: "apertura-ancha.mp4?v=50", ancho: 1920, alto: 1080, sv: { x: 960.2, y: 445.7, ancho: 215.6 }, duracion: 2000, espera: .32 },
};
const pantallaAncha = matchMedia("(min-aspect-ratio: 1/1)");   // la misma condición que usa la imagen del sobre
let version;
function continuarMonograma() {
  const m = document.querySelector(".monograma");
  if (video.duration - video.currentTime > .5 || !m.offsetWidth) return;
  const { sv } = version;
  const c = video.getBoundingClientRect();
  const zoom = Math.max(c.width / version.ancho, c.height / version.alto);
  m.style.transition = "none";
  const r = m.getBoundingClientRect();
  const x = c.left + c.width / 2 + (sv.x - version.ancho / 2) * zoom - (r.left + r.width / 2);
  const y = c.top + c.height / 2 + (sv.y - version.alto / 2) * zoom - (r.top + r.height / 2);
  const inicio = `translate(${x}px, ${y}px) scale(${sv.ancho * zoom / r.width})`;
  m.animate([
    { transform: inicio, easing: "linear" },
    { transform: inicio, offset: version.espera, easing: "cubic-bezier(.45, 0, .15, 1)" },
    { transform: "none" },
  ], { duration: version.duracion, fill: "backwards" });
}

function entrar() {
  if (estado === "dentro") return;
  estado = "dentro";
  clearTimeout(vigia);
  cuerpo.classList.remove("cerrado");
  cuerpo.classList.add("abierto");
  if (!sinMovimiento) continuarMonograma();
  $("invitacion").inert = false;
  document.querySelector("meta[name=theme-color]").content = "#f7dfd1";
  setTimeout(() => { video.pause(); $("sobre").remove(); }, 1300);
}
// El video se descarga mientras se ve el sobre, para que al tocarlo arranque al instante.
// Si se toca antes de que termine, se reproduce directo de internet.
let descarga;
function prepararVideo() {
  if (estado !== "cerrado" || sinMovimiento) return;
  descarga?.abort();
  descarga = new AbortController();
  version = VIDEOS[pantallaAncha.matches ? "horizontal" : "vertical"];
  const esta = version;
  video.src = version.src;
  fetch(version.src, { signal: descarga.signal })
    .then((r) => { if (!r.ok) throw r.status; return r.blob(); })
    .then((b) => { if (estado === "cerrado" && version === esta) { video.src = URL.createObjectURL(b); video.load(); } })
    .catch(() => {});
}
prepararVideo();
pantallaAncha.addEventListener("change", prepararVideo);   // si giran el teléfono antes de abrir
// Si el video no arranca o se queda detenido, se entra de todos modos
function vigilar() {
  clearTimeout(vigia);
  if (estado === "abriendo") vigia = setTimeout(entrar, video.currentTime ? 5000 : 12000);
}
$("sobre").addEventListener("click", () => {
  if (estado !== "cerrado") return;
  estado = "abriendo";
  descarga?.abort();
  if (sinMovimiento) return entrar();
  $("aviso").textContent = "Abriendo…";
  vigilar();
  video.play().catch(entrar);
});
video.addEventListener("playing", () => cuerpo.classList.add("viendo"));
video.addEventListener("timeupdate", vigilar);
video.addEventListener("ended", entrar);

/* ---------- Contenido ---------- */
const dia = new Date(`${DATOS.fecha}T${DATOS.hora || "00:00"}:00`);
$("dia-semana").textContent = dia.toLocaleDateString("es-MX", { weekday: "long" });
$("fecha").textContent = dia.toLocaleDateString("es-MX", { day: "numeric", month: "long" });
$("anio").textContent = dia.getFullYear();
$("mensaje").append(...DATOS.mensaje.flatMap((t) => {
  const s = document.createElement("span"); s.textContent = t; return [s, " "];
}));

const hora12 = (h) => {
  if (!h) return "Hora por confirmar";
  const [a, b] = h.split(":").map(Number);
  return `${a % 12 || 12}:${String(b).padStart(2, "0")} ${a < 12 ? "a. m." : "p. m."}`;
};
const enlace = (texto, href) => crear("a", { className: "boton claro", href, target: "_blank", rel: "noopener", textContent: texto });
const parrafo = (texto, className = "") => texto && crear("p", { className, textContent: texto });

for (const [titulo, nombres] of [["En compañía de mis padres", DATOS.padres], ["Y de mis padrinos", DATOS.padrinos]]) {
  if (nombres.length) {
    $("familia").append(crear("div", { className: "aparece" },
      crear("h3", { textContent: titulo }),
      ...nombres.map((n) => crear("strong", { textContent: n }))));
  }
}
if (!$("familia").children.length) document.querySelector(".familia").remove();

for (const e of DATOS.itinerario) {
  $("itinerario").append(crear("li", { className: "aparece" },
    parrafo((e.desde ? "A partir de las " : "") + hora12(e.hora), "hora"),
    crear("h3", { textContent: e.titulo }),
    parrafo(e.lugar || (e.destacado ? "" : "Lugar por confirmar")),
    parrafo(e.destacado, "destacado"),
    parrafo(e.direccion),
    e.mapa && enlace("Ver mapa", e.mapa)));
}
$("vestimenta").append(parrafo(DATOS.vestimenta || POR_CONFIRMAR),
  crear("div", { className: "ropas" }, ...DATOS.vestimentaDetalle.map((v) => crear("div", { className: "ropa" },
    crear("img", { src: v.icono, alt: "" }), crear("h3", { textContent: v.quien }), parrafo(v.ropa)))));
$("regalos").append(
  parrafo(DATOS.regalosNota || (DATOS.regalos.length ? "" : POR_CONFIRMAR)) || "",
  ...DATOS.regalos.map((r) => enlace(r.nombre, r.enlace)));
if (DATOS.fotos.length) {
  $("galeria").hidden = false;
  $("fotos").append(...DATOS.fotos.map((src, i) => crear("img", { src, alt: `Sofía Valeria, foto ${i + 1}` })));
}

/* ---------- Cuenta regresiva ---------- */
const partes = ["días", "horas", "minutos", "segundos"].map((t) => {
  const b = crear("b");
  $("reloj").append(crear("div", {}, b, crear("small", { textContent: t })));
  return b;
});
const tictac = setInterval(contar, 1000);
function contar() {
  const s = Math.floor((dia - Date.now()) / 1000);
  if (s <= 0) {
    clearInterval(tictac);
    document.querySelector(".banda-texto").hidden = true;
    $("reloj").replaceChildren(crear("p", { textContent: "¡Llegó el gran día!" }));
    return;
  }
  [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
    .forEach((n, i) => { partes[i].textContent = i ? String(n).padStart(2, "0") : n; });
}
contar();

/* ---------- Movimiento al deslizar ---------- */
const vistos = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("visto"); vistos.unobserve(e.target); }
}), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".aparece").forEach((el) => vistos.observe(el));

let pendiente = false;
function mover() {
  pendiente = false;
  const r = $("linea").getBoundingClientRect();
  const avance = Math.min(1, Math.max(0, (innerHeight * .7 - r.top) / r.height));
  $("hilo").style.transform = `scaleY(${sinMovimiento ? 1 : avance})`;
}
addEventListener("scroll", () => {
  if (!pendiente) { pendiente = true; requestAnimationFrame(mover); }
}, { passive: true });
addEventListener("resize", mover);
mover();

/* ---------- Confirmación con boletos ---------- */
const pase = $("pase");
const codigo = new URLSearchParams(location.search).get("i") || "";
const enPrueba = !DATOS.boletos;
const mostrar = (...elementos) => pase.replaceChildren(...elementos.filter(Boolean));
const cuantos = (n) => `${n} ${n === 1 ? "boleto" : "boletos"}`;

async function pedir(respuesta) {
  // El cuerpo va como texto simple para que Google acepte la petición desde otra página
  const url = DATOS.boletos + (respuesta ? "" : "?i=" + encodeURIComponent(codigo));
  const r = await fetch(url, respuesta && { method: "POST", body: JSON.stringify(respuesta) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}

async function cargarPase() {
  if (enPrueba) return formulario({ invitado: "Familia de ejemplo", boletos: 4 });
  if (!codigo) return mostrar(parrafo("Para confirmar, abre la invitación con el enlace personal que te enviamos por WhatsApp."));
  mostrar(parrafo("Buscando tu pase…"));
  try {
    const d = await pedir();
    if (!d.ok) mostrar(parrafo("No encontramos este pase. Revisa que el enlace esté completo o escríbenos."));
    else if (d.respuesta) agradecer(d, d.respuesta);
    else formulario(d);
  } catch {
    mostrar(parrafo("No pudimos cargar tu pase."),
      crear("button", { type: "button", className: "boton claro", textContent: "Intentar de nuevo", onclick: cargarPase }));
  }
}

function campo(etiqueta, control) {
  control.id = "c-" + control.name;
  return crear("div", {}, crear("label", { htmlFor: control.id, textContent: etiqueta }), control);
}

function formulario(d, previa = {}) {
  const opcion = (valor, texto) => crear("label", {},
    crear("input", { type: "radio", name: "asiste", value: valor, required: true, checked: previa.asiste === valor }),
    crear("span", { textContent: texto }));
  const personas = crear("select", { name: "personas" },
    ...Array.from({ length: d.boletos }, (_, i) => crear("option", { value: i + 1, textContent: i + 1 })));
  personas.value = Math.min(previa.personas || d.boletos, d.boletos);
  const cuantas = campo("Número de personas", personas);
  const error = crear("p", { className: "error" });
  error.setAttribute("role", "alert");
  const boton = crear("button", { className: "boton", textContent: "Enviar confirmación" });

  const f = crear("form", {},
    campo("Nombre", crear("input", { type: "text", name: "nombre", required: true, maxLength: 80, autocomplete: "name", value: previa.nombre || "" })),
    crear("fieldset", {}, crear("legend", { textContent: "¿Nos acompañas?" }),
      crear("div", { className: "opciones" }, opcion("Sí", "Sí, ahí estaré"), opcion("No", "No podré ir"))),
    cuantas,
    campo("Celular", crear("input", { type: "tel", name: "celular", required: true, maxLength: 20, autocomplete: "tel", value: previa.celular || "" })),
    campo("Unas palabras para Sofía (opcional)", crear("textarea", { name: "dedicatoria", maxLength: 500, value: previa.dedicatoria || "" })),
    error, boton);
  const ajustar = () => { cuantas.hidden = f.elements.asiste.value === "No"; };
  f.addEventListener("change", ajustar);
  ajustar();

  f.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    error.textContent = "";
    const r = Object.fromEntries(new FormData(f));
    r.nombre = r.nombre.trim();
    r.personas = r.asiste === "Sí" ? Number(r.personas) : 0;
    if (!r.nombre) { error.textContent = "Escribe tu nombre."; return; }
    if (r.celular.replace(/\D/g, "").length < 10) { error.textContent = "Escribe tu celular a 10 dígitos."; return; }
    boton.disabled = true;
    boton.textContent = "Enviando…";
    try {
      if (!enPrueba) {
        const s = await pedir({ ...r, i: codigo });
        if (s.error === "boletos") {
          error.textContent = "Tus boletos cambiaron. Vuelve a abrir la invitación para ver cuántos tienes.";
          return;
        }
        if (!s.ok) throw new Error(s.error);
      }
      agradecer(d, r);
      pase.scrollIntoView({ block: "center" });
    } catch {
      error.textContent = "No se pudo guardar tu respuesta. Revisa tu conexión e intenta de nuevo.";
    } finally {
      boton.disabled = false;
      boton.textContent = "Enviar confirmación";
    }
  });

  mostrar(
    enPrueba && parrafo("Vista de prueba: las respuestas todavía no se guardan.", "prueba"),
    crear("p", { className: "boletos" }, crear("strong", { textContent: d.invitado }),
      `Reservamos ${cuantos(d.boletos)} para ti`),
    f);
}

function agradecer(d, r) {
  const va = r.asiste === "Sí";
  mostrar(
    parrafo(va ? "¡Gracias!" : "Te extrañaremos", "gracias"),
    parrafo(va ? `Confirmaste ${r.personas} de ${cuantos(d.boletos)}.` : "Gracias por avisarnos."),
    enPrueba && parrafo("Vista de prueba: esta respuesta no se guardó.", "prueba"),
    crear("button", { type: "button", className: "boton claro", textContent: "Cambiar mi respuesta", onclick: () => formulario(d, r) }));
}
cargarPase();

/* ---------- Fotos que se mueven al deslizar ---------- */
const escenas = [...document.querySelectorAll("[data-show]")];
let moviendo = false;
function animarFotos() {
  moviendo = false;
  for (const e of escenas) {
    const r = e.getBoundingClientRect();
    // El arco se abre desde que asoma hasta un poco después de llenar la pantalla; las demás, mientras cruzan
    const p = e.dataset.show === "arco"
      ? (innerHeight * .6 - r.top) / (innerHeight * .6 + (r.height - innerHeight) * .6)
      : (innerHeight - r.top) / (e.dataset.show === "alejar" ? r.height : innerHeight + r.height);
    e.style.setProperty("--p", sinMovimiento ? 1 : Math.min(1, Math.max(0, p)).toFixed(3));
  }
}
addEventListener("scroll", () => {
  if (!moviendo) { moviendo = true; requestAnimationFrame(animarFotos); }
}, { passive: true });
addEventListener("resize", animarFotos);
animarFotos();
