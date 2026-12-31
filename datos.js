// DATOS DE LA INVITACIÓN: aquí se cambia todo el contenido.
// Lo que quede vacío ("") aparece como "Por confirmar" o no se muestra.
const DATOS = {
  fecha: "2027-02-20",
  hora: "",                       // hora de inicio en formato 24 h, ejemplo "18:00"
  mensaje: "Hay momentos que solo se viven una vez, y quiero vivir este contigo.",

  padres: ["Gustavo Ramos Rodríguez", "Patricia Rodríguez Flores"],
  padrinos: ["Mauricio García Ballinas", "Yenisse Ramírez Reyes"],

  itinerario: [
    { titulo: "Ceremonia", hora: "", lugar: "Iglesia de la Concordia", direccion: "", mapa: "" },
    { titulo: "Recepción", hora: "19:00", lugar: "Salón Imperial", direccion: "", mapa: "" },
  ],

  vestimenta: "Formal",
  vestimentaDetalle: [
    { quien: "Niñas", ropa: "Vestido", icono: "img/icono_vestido.webp" },
    { quien: "Niños", ropa: "Pantalón y saco", icono: "img/icono_traje.svg" },
  ],
  regalos: [],                    // ejemplo [{ nombre: "Liverpool", enlace: "https://..." }]
  regalosNota: "",
  fotos: ["img/foto-0001.webp", "img/foto-0714.webp", "img/foto-0417.webp"],   // las de la galería

  // Dirección de la tabla de boletos (termina en /exec). Ver boletos/LEEME.md
  boletos: "",
};
