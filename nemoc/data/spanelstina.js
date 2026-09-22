const SUBJECT_KEY = "spanelstina";
const DAYS = [
  {
    title: "Día 1 · Verbos regulares en presente",
    items: [
      { type: "text", q: "Conjuga „hablar“ en la forma „yo“.", answers: ["hablo"], explain: "yo hablo" },
      { type: "text", q: "Conjuga „comer“ en la forma „tú“.", answers: ["comes"], explain: "tú comes" },
      { type: "text", q: "Conjuga „vivir“ en la forma „nosotros“.", answers: ["vivimos"], explain: "nosotros vivimos" },
      { type: "text", q: "Conjuga „trabajar“ en la forma „ellos“.", answers: ["trabajan"], explain: "ellos trabajan" },
      { type: "text", q: "Conjuga „escribir“ en la forma „él“.", answers: ["escribe"], explain: "él escribe" },
      { type: "choice", q: "¿Cuál es la forma correcta de „estudiar“ para „vosotros“?", options: ["estudiáis", "estudian", "estudamos", "estudás"], correct: 0, explain: "vosotros estudiáis" },
      { type: "text", q: "Completa: „Yo ___ (leer) muchos libros.“", answers: ["leo"], explain: "yo leo" },
      { type: "text", q: "Completa: „Ella ___ (abrir) la puerta.“", answers: ["abre"], explain: "ella abre" },
    ],
  },
  {
    title: "Día 2 · Verbos irregulares",
    items: [
      { type: "text", q: "Conjuga „ser“ en la forma „yo“.", answers: ["soy"], explain: "yo soy" },
      { type: "text", q: "Conjuga „estar“ en la forma „tú“.", answers: ["estás", "estas"], explain: "tú estás" },
      { type: "text", q: "Conjuga „tener“ en la forma „él/ella“.", answers: ["tiene"], explain: "él/ella tiene" },
      { type: "text", q: "Conjuga „ir“ en la forma „nosotros“.", answers: ["vamos"], explain: "nosotros vamos" },
      { type: "text", q: "Conjuga „hacer“ en la forma „yo“.", answers: ["hago"], explain: "yo hago" },
      { type: "choice", q: "¿Cuál es la forma correcta de „poder“ para „ellos“?", options: ["pueden", "podan", "podemos", "podes"], correct: 0, explain: "ellos pueden" },
      { type: "text", q: "Completa: „Yo ___ (querer) un café, por favor.“", answers: ["quiero"], explain: "yo quiero" },
      { type: "choice", q: "¿Ser o estar? „María ___ muy contenta hoy.“", options: ["es", "está"], correct: 1, explain: "Estado temporal → estar: está contenta." },
    ],
  },
  {
    title: "Día 3 · Los interrogativos",
    items: [
      { type: "text", q: "Completa: „¿___ te llamas?“ (How do you call yourself / What's your name)", answers: ["cómo", "como"], explain: "¿Cómo te llamas?" },
      { type: "text", q: "Completa: „¿___ vives?“ (Where do you live)", answers: ["dónde", "donde"], explain: "¿Dónde vives?" },
      { type: "text", q: "Completa: „¿___ años tienes?“ (How old are you)", answers: ["cuántos", "cuantos"], explain: "¿Cuántos años tienes?" },
      { type: "text", q: "Completa: „¿___ es tu cumpleaños?“ (When is your birthday)", answers: ["cuándo", "cuando"], explain: "¿Cuándo es tu cumpleaños?" },
      { type: "text", q: "Completa: „¿___ es esa chica?“ (Who is that girl)", answers: ["quién", "quien"], explain: "¿Quién es esa chica?" },
      { type: "text", q: "Completa: „¿___ no vienes a la fiesta?“ (Why don't you come to the party)", answers: ["por qué", "por que"], explain: "¿Por qué no vienes a la fiesta?" },
      { type: "choice", q: "¿Cuál pregunta por una cosa?", options: ["¿Qué hora es?", "¿Quién es?", "¿Dónde está?", "¿Cuándo llega?"], correct: 0, explain: "„Qué“ se usa para preguntar por cosas." },
      { type: "text", q: "Completa: „¿___ cuesta el libro?“ (How much does the book cost)", answers: ["cuánto", "cuanto"], explain: "¿Cuánto cuesta el libro?" },
    ],
  },
  {
    title: "Día 4 · Los posesivos y la frase negativa",
    items: [
      { type: "text", q: "Completa: „Este es ___ libro.“ (mi libro)", answers: ["mi"], explain: "mi libro" },
      { type: "text", q: "Completa: „___ perro es muy grande.“ (nuestro perro)", answers: ["nuestro"], explain: "nuestro perro" },
      { type: "choice", q: "„Es el coche de ellos.“ = „Es ___ coche.“", options: ["su", "sus", "tu", "nuestro"], correct: 0, explain: "de ellos → su coche" },
      { type: "text", q: "Completa: „¿Son estos ___ zapatos?“ (tus zapatos)", answers: ["tus"], explain: "tus zapatos" },
      { type: "text", q: "Convierte a la forma negativa: „Yo como carne.“ → „Yo ___ como carne.“", answers: ["no"], explain: "Yo no como carne." },
      { type: "text", q: "Convierte a negativa toda la frase: „Ella tiene hermanos.“", answers: ["ella no tiene hermanos", "ella no tiene hermanos."], explain: "Ella no tiene hermanos." },
      { type: "choice", q: "¿Cuál es la frase negativa correcta?", options: ["No yo quiero café.", "Yo no quiero café.", "Yo quiero no café.", "No quiero yo café."], correct: 1, explain: "„no“ va justo antes del verbo." },
      { type: "text", q: "Completa con „nada“: „No quiero ___.“", answers: ["nada"], explain: "No quiero nada." },
    ],
  },
  {
    title: "Día 5 · Ir a + infinitivo y repaso mixto",
    items: [
      { type: "text", q: "Completa „ir a + infinitivo“: „Esta tarde yo ___ (pasear).“", answers: ["voy a pasear"], explain: "voy a pasear" },
      { type: "text", q: "Completa: „Mañana nosotros ___ (estudiar) español.“", answers: ["vamos a estudiar"], explain: "vamos a estudiar" },
      { type: "text", q: "Completa: „Ellos ___ (jugar) al fútbol el sábado.“", answers: ["van a jugar"], explain: "van a jugar" },
      { type: "choice", q: "¿Cuál expresa un plan futuro cercano?", options: ["Voy a comer.", "Como.", "Comí.", "Comería."], correct: 0, explain: "ir a + infinitivo expresa un futuro próximo/planeado." },
      { type: "text", q: "Completa: „Tú ___ a leer.“ (forma de „ir“ para tú)", answers: ["vas"], explain: "tú vas a leer" },
      { type: "choice", q: "¿Ser o estar? „Nosotros ___ estudiantes.“", options: ["somos", "estamos"], correct: 0, explain: "Característica permanente → ser: somos estudiantes." },
      { type: "text", q: "Completa la pregunta: „¿___ vas de vacaciones?“ (Where are you going on holiday)", answers: ["adónde", "adonde", "dónde", "donde"], explain: "¿Adónde vas de vacaciones?" },
      { type: "text", q: "Completa: „Mi hermano ___ (tener) quince años.“", answers: ["tiene"], explain: "mi hermano tiene" },
      { type: "text", q: "Convierte a negativa: „Nosotros hablamos inglés.“", answers: ["nosotros no hablamos inglés", "nosotros no hablamos ingles"], explain: "Nosotros no hablamos inglés." },
    ],
  },
];
