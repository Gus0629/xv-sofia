// DATOS DE LA INVITACIÓN: aquí se cambia todo el contenido.
// Lo que quede vacío ("") aparece como "Por confirmar" o no se muestra.
const DATOS = {
  fecha: "2027-02-20",
  hora: "",                       // hora de inicio en formato 24 h, ejemplo "18:00"
  mensaje: "Hay momentos que solo se viven una vez, y quiero vivir este contigo.",

  padres: ["Nombre de mi papá", "Nombre de mi mamá"],                     // ejemplo ["Nombre del papá", "Nombre de la mamá"]
  padrinos: ["Nombres de mis padrinos"],

  itinerario: [
    { titulo: "Ceremonia", hora: "", lugar: "", direccion: "", mapa: "" },
    { titulo: "Recepción", hora: "", lugar: "", direccion: "", mapa: "" },
  ],

  vestimenta: "",                 // ejemplo "Formal"
  vestimentaNota: "",
  regalos: [],                    // ejemplo [{ nombre: "Liverpool", enlace: "https://..." }]
  regalosNota: "",
  fotos: [],                      // ejemplo ["fotos/1.jpg", "fotos/2.jpg"]

  // Dirección de la tabla de boletos (termina en /exec). Ver boletos/LEEME.md
  boletos: "",
};
