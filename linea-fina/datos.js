// DATOS DE LA INVITACIÓN: aquí se cambia todo el contenido.
// Lo que quede vacío ("") aparece como "Por confirmar" o no se muestra.
const DATOS = {
  fecha: "2027-02-20",
  hora: "19:00",                       // hora de inicio en formato 24 h, ejemplo "18:00"
  mensaje: [
    "Hay momentos en la vida que se sueñan y se guardan para siempre en el corazón.",
    "Hoy ha llegado el mío",
    "y quiero disfrutar cada instante compartiendo esta felicidad con quienes han sido parte de mi historia.",
  ],

  padres: ["Gustavo Ramos Rodríguez", "Patricia Rodríguez Flores"],
  padrinos: ["Mauricio García Ballinas", "Yenise Ramírez Reyes"],

  itinerario: [
    { titulo: "Ceremonia", hora: "19:00", lugar: "Iglesia Santa María de Guadalupe", destacado: "La Concordia", direccion: "", mapa: "" },
    { titulo: "Recepción", hora: "20:30", desde: true, lugar: "", destacado: "Salón Imperial", direccion: "", mapa: "" },
  ],

  vestimenta: "Formal",
  vestimentaDetalle: [
    { quien: "Niñas", ropa: "Vestido", icono: "img/icono_vestido.webp" },
    { quien: "Niños", ropa: "Pantalón y saco", icono: "img/icono_traje.svg" },
  ],
  regalos: [],                    // ejemplo [{ nombre: "Liverpool", enlace: "https://..." }]
  regalosNota: "",
  fotos: [],   // las de la galería

  // Dirección de la tabla de boletos (termina en /exec). Ver boletos/LEEME.md
  boletos: "",
};
