// Audios (guiones para el sintetizador de voz) y textos de lectura, con preguntas.
export type QA = { q: string; qEs: string; options: string[]; a: number };
export type Line = { who: string; text: string };
export type Listening = { id: string; title: string; titleEs: string; lines: Line[]; qs: QA[]; t: string[] };
export type Reading = { id: string; title: string; titleEs: string; text: string[]; qs: QA[]; t: string[] };

export const LISTENINGS: Listening[] = [
  {
    id: "l-a1-1", title: "Meeting a new neighbour", titleEs: "Conocer a un vecino nuevo", t: ["a1", "intro"],
    lines: [
      { who: "Ana", text: "Hello! Are you the new neighbour?" },
      { who: "Tom", text: "Yes, I am. My name is Tom. I am from Ireland." },
      { who: "Ana", text: "Nice to meet you, Tom. I am Ana. I live in flat number four." },
      { who: "Tom", text: "Nice to meet you too. Do you work near here?" },
      { who: "Ana", text: "Yes, I am a nurse. I work at the hospital on this street." },
    ],
    qs: [
      { q: "Where is Tom from?", qEs: "¿De dónde es Tom?", options: ["Ireland", "Italy", "Iceland", "England"], a: 0 },
      { q: "What is Ana's job?", qEs: "¿Cuál es el trabajo de Ana?", options: ["A teacher", "A nurse", "A doctor", "A driver"], a: 1 },
      { q: "Which flat does Ana live in?", qEs: "¿En qué departamento vive Ana?", options: ["Number two", "Number three", "Number four", "Number five"], a: 2 },
    ],
  },
  {
    id: "l-a1-2", title: "A normal morning", titleEs: "Una mañana normal", t: ["a1", "routine"],
    lines: [
      { who: "Sam", text: "I wake up at half past six every day." },
      { who: "Sam", text: "I have a shower and then I drink a big coffee." },
      { who: "Sam", text: "I do not eat breakfast because I am never hungry in the morning." },
      { who: "Sam", text: "I take the bus at seven and I start work at eight." },
    ],
    qs: [
      { q: "What time does Sam wake up?", qEs: "¿A qué hora se despierta Sam?", options: ["At six", "At half past six", "At seven", "At eight"], a: 1 },
      { q: "Why doesn't Sam eat breakfast?", qEs: "¿Por qué Sam no desayuna?", options: ["He has no food", "He is never hungry in the morning", "He has no time", "He does not like bread"], a: 1 },
      { q: "How does Sam go to work?", qEs: "¿Cómo va Sam al trabajo?", options: ["By car", "By train", "By bus", "On foot"], a: 2 },
    ],
  },
  {
    id: "l-a1-3", title: "At the coffee shop", titleEs: "En la cafetería", t: ["a1", "shopping"],
    lines: [
      { who: "Waiter", text: "Good morning. What would you like?" },
      { who: "Customer", text: "A black coffee and a cheese sandwich, please." },
      { who: "Waiter", text: "Anything to drink with that? Water, juice?" },
      { who: "Customer", text: "A small bottle of water, please. How much is it?" },
      { who: "Waiter", text: "That is six pounds fifty." },
    ],
    qs: [
      { q: "What does the customer order to eat?", qEs: "¿Qué pide para comer?", options: ["A cheese sandwich", "A cake", "Soup", "Nothing"], a: 0 },
      { q: "What does the customer drink?", qEs: "¿Qué toma?", options: ["Only coffee", "Coffee and water", "Juice", "Tea"], a: 1 },
      { q: "How much is the bill?", qEs: "¿Cuánto es la cuenta?", options: ["Five pounds", "Six pounds fifty", "Sixteen pounds", "Six pounds"], a: 1 },
    ],
  },
  {
    id: "l-a2-1", title: "Asking for directions", titleEs: "Pedir indicaciones", t: ["a2", "city"],
    lines: [
      { who: "Tourist", text: "Excuse me, is there a bank near here?" },
      { who: "Local", text: "Yes, go straight on and take the second street on the left." },
      { who: "Local", text: "The bank is next to the pharmacy, opposite the park." },
      { who: "Tourist", text: "Is it far? I am walking." },
      { who: "Local", text: "No, about five minutes on foot." },
    ],
    qs: [
      { q: "Which street must the tourist take?", qEs: "¿Qué calle debe tomar?", options: ["The first on the right", "The second on the left", "The third on the left", "The second on the right"], a: 1 },
      { q: "Where exactly is the bank?", qEs: "¿Dónde está exactamente el banco?", options: ["Inside the park", "Next to the pharmacy", "Behind the hospital", "Opposite the school"], a: 1 },
      { q: "How long is the walk?", qEs: "¿Cuánto se tarda caminando?", options: ["Two minutes", "Five minutes", "Fifteen minutes", "Half an hour"], a: 1 },
    ],
  },
  {
    id: "l-a2-2", title: "Last weekend", titleEs: "El fin de semana pasado", t: ["a2", "past"],
    lines: [
      { who: "Lisa", text: "What did you do last weekend?" },
      { who: "Mark", text: "I went to the mountains with my brother. We left on Saturday morning." },
      { who: "Lisa", text: "Did you like it?" },
      { who: "Mark", text: "It was fantastic, but it rained on Sunday, so we came back early." },
      { who: "Lisa", text: "I stayed at home. I watched two films and cooked a lot." },
    ],
    qs: [
      { q: "Who did Mark travel with?", qEs: "¿Con quién viajó Mark?", options: ["His brother", "His sister", "Lisa", "Alone"], a: 0 },
      { q: "Why did they come back early?", qEs: "¿Por qué volvieron temprano?", options: ["They were tired", "It rained", "They had work", "The car broke"], a: 1 },
      { q: "What did Lisa do?", qEs: "¿Qué hizo Lisa?", options: ["She travelled", "She worked", "She stayed at home", "She visited Mark"], a: 2 },
    ],
  },
  {
    id: "l-a2-3", title: "Booking a hotel room", titleEs: "Reservar una habitación", t: ["a2", "travel"],
    lines: [
      { who: "Receptionist", text: "Good afternoon, Sea View Hotel. How can I help you?" },
      { who: "Guest", text: "I would like to book a double room for three nights, from Friday." },
      { who: "Receptionist", text: "Of course. That is one hundred and twenty euros per night, breakfast included." },
      { who: "Guest", text: "Is there parking at the hotel?" },
      { who: "Receptionist", text: "Yes, but it costs ten euros a day." },
    ],
    qs: [
      { q: "How many nights is the booking?", qEs: "¿Cuántas noches reserva?", options: ["Two", "Three", "Four", "Five"], a: 1 },
      { q: "What is included in the price?", qEs: "¿Qué incluye el precio?", options: ["Parking", "Dinner", "Breakfast", "Nothing"], a: 2 },
      { q: "How much is the parking?", qEs: "¿Cuánto cuesta el estacionamiento?", options: ["It is free", "Ten euros a day", "Twenty euros a day", "One hundred euros"], a: 1 },
    ],
  },
  {
    id: "l-b1-1", title: "A phone call to the office", titleEs: "Una llamada a la oficina", t: ["b1", "work"],
    lines: [
      { who: "Receptionist", text: "Good morning, Delta Systems. How may I help you?" },
      { who: "Caller", text: "Hello, this is Marta Ruiz. Could I speak to Mr Evans, please?" },
      { who: "Receptionist", text: "I am afraid he is in a meeting until eleven. Can I take a message?" },
      { who: "Caller", text: "Yes, please. Could you tell him that the delivery has been delayed until Thursday?" },
      { who: "Receptionist", text: "Certainly. I will ask him to call you back this afternoon." },
    ],
    qs: [
      { q: "Why can't Marta speak to Mr Evans?", qEs: "¿Por qué no puede hablar con el Sr. Evans?", options: ["He is ill", "He is in a meeting", "He is on holiday", "He has left the company"], a: 1 },
      { q: "What is the message about?", qEs: "¿De qué se trata el mensaje?", options: ["A delayed delivery", "A new contract", "A cancelled meeting", "An invoice"], a: 0 },
      { q: "What will happen this afternoon?", qEs: "¿Qué pasará esta tarde?", options: ["Marta will visit the office", "Mr Evans will call her back", "The delivery will arrive", "Nothing"], a: 1 },
    ],
  },
  {
    id: "l-b1-2", title: "A job interview", titleEs: "Una entrevista de trabajo", t: ["b1", "work"],
    lines: [
      { who: "Interviewer", text: "Thank you for coming. Could you tell me a little about your experience?" },
      { who: "Candidate", text: "Of course. I have worked in customer service for four years, mostly by phone and email." },
      { who: "Interviewer", text: "And why do you want to change jobs?" },
      { who: "Candidate", text: "I am looking for a role with more responsibility, where I can use my English every day." },
      { who: "Interviewer", text: "Great. We will let you know our decision by the end of next week." },
    ],
    qs: [
      { q: "How long has the candidate worked in customer service?", qEs: "¿Cuánto trabajó en atención al cliente?", options: ["Two years", "Three years", "Four years", "Ten years"], a: 2 },
      { q: "Why does the candidate want to change jobs?", qEs: "¿Por qué quiere cambiar de trabajo?", options: ["For a better salary", "For more responsibility", "Because of the boss", "To move city"], a: 1 },
      { q: "When will the company reply?", qEs: "¿Cuándo responderá la empresa?", options: ["Tomorrow", "By the end of next week", "In a month", "Never"], a: 1 },
    ],
  },
  {
    id: "l-b1-3", title: "Talking about plans", titleEs: "Hablar de planes", t: ["b1", "future"],
    lines: [
      { who: "Ken", text: "What are you doing this summer?" },
      { who: "Ruth", text: "I am going to take an intensive English course in Dublin." },
      { who: "Ken", text: "That sounds expensive." },
      { who: "Ruth", text: "It is, but I have been saving money since January. If I pass the B2 exam, I will apply for a job abroad." },
      { who: "Ken", text: "Good luck! I am sure you will do well." },
    ],
    qs: [
      { q: "What is Ruth going to do?", qEs: "¿Qué va a hacer Ruth?", options: ["Work in Dublin", "Take an English course", "Visit her family", "Buy a house"], a: 1 },
      { q: "How is she paying for it?", qEs: "¿Cómo lo paga?", options: ["Her parents pay", "She has been saving since January", "A scholarship", "A bank loan"], a: 1 },
      { q: "What will she do if she passes B2?", qEs: "¿Qué hará si aprueba el B2?", options: ["Apply for a job abroad", "Study C1", "Move to Dublin", "Stop studying"], a: 0 },
    ],
  },
  {
    id: "l-b2-1", title: "A problem at work", titleEs: "Un problema en el trabajo", t: ["b2", "work"],
    lines: [
      { who: "Manager", text: "We need to talk about the report that was sent to the client yesterday." },
      { who: "Employee", text: "Is there a problem with it?" },
      { who: "Manager", text: "The figures in the third section were not updated, so the client received old data." },
      { who: "Employee", text: "I am sorry. I should have checked the file before sending it. I will send a corrected version today." },
      { who: "Manager", text: "Please do, and add a short note explaining the mistake. Honesty works better than excuses." },
    ],
    qs: [
      { q: "What was wrong with the report?", qEs: "¿Qué estaba mal en el informe?", options: ["It was late", "The figures were not updated", "It was too long", "It had no conclusion"], a: 1 },
      { q: "What does the employee admit?", qEs: "¿Qué admite el empleado?", options: ["That the client is wrong", "That he should have checked the file", "That he never saw the file", "That the data was correct"], a: 1 },
      { q: "What does the manager want in the new email?", qEs: "¿Qué quiere el jefe en el nuevo correo?", options: ["A long apology", "A note explaining the mistake", "A meeting request", "Nothing extra"], a: 1 },
    ],
  },
  {
    id: "l-b2-2", title: "Remote work debate", titleEs: "Debate sobre el trabajo remoto", t: ["b2", "opinion"],
    lines: [
      { who: "Host", text: "Many companies are asking employees to return to the office. Is that reasonable?" },
      { who: "Guest A", text: "In my view, teams that never meet in person lose creativity. Ideas come from casual conversations." },
      { who: "Guest B", text: "I would argue the opposite. People are more productive at home, and they save two hours of travel a day." },
      { who: "Guest A", text: "That may be true for experienced staff, but new employees learn far more quickly when they sit next to someone." },
      { who: "Guest B", text: "Then the solution is a hybrid model rather than forcing everyone back five days a week." },
    ],
    qs: [
      { q: "What is Guest A's main argument?", qEs: "¿Cuál es el argumento principal del invitado A?", options: ["Offices are cheaper", "Meeting in person helps creativity and training", "Home workers are lazy", "Travel is enjoyable"], a: 1 },
      { q: "What does Guest B mention as an advantage of home working?", qEs: "¿Qué ventaja menciona el invitado B?", options: ["Saving two hours of travel", "Better salaries", "More holidays", "Bigger offices"], a: 0 },
      { q: "What compromise is suggested?", qEs: "¿Qué solución intermedia se sugiere?", options: ["Working only from home", "Five days in the office", "A hybrid model", "Changing companies"], a: 2 },
    ],
  },
  {
    id: "l-c1-1", title: "University lecture: sleep", titleEs: "Clase universitaria: el sueño", t: ["c1", "academic"],
    lines: [
      { who: "Lecturer", text: "Today we will examine why sleep deprivation affects decision making." },
      { who: "Lecturer", text: "Studies suggest that after seventeen hours without sleep, performance resembles that of a person with alcohol in their blood." },
      { who: "Lecturer", text: "What is particularly striking is that participants consistently rated their own performance as normal." },
      { who: "Lecturer", text: "In other words, the tired brain loses not only accuracy but also the ability to notice its own errors." },
    ],
    qs: [
      { q: "What is the lecture mainly about?", qEs: "¿De qué trata principalmente la clase?", options: ["How to sleep better", "The effect of lack of sleep on decisions", "Alcohol and driving", "University exams"], a: 1 },
      { q: "What happens after seventeen hours awake?", qEs: "¿Qué pasa tras diecisiete horas despierto?", options: ["Performance is similar to being under the influence of alcohol", "People fall asleep instantly", "Memory improves", "Nothing measurable"], a: 0 },
      { q: "What did participants believe about themselves?", qEs: "¿Qué creían los participantes?", options: ["That they were performing normally", "That they were failing", "That they needed coffee", "That the test was unfair"], a: 0 },
    ],
  },
];

export const READINGS: Reading[] = [
  {
    id: "r-a1-1", title: "Marta's day", titleEs: "El día de Marta", t: ["a1", "routine"],
    text: [
      "Marta is twenty-six years old and she lives in a small flat in Valencia.",
      "She works in a bookshop from Monday to Friday. She starts at nine and finishes at six.",
      "She does not have a car, so she goes to work by bicycle. It takes fifteen minutes.",
      "In the evening she cooks dinner and studies English for one hour. She is tired, but she likes her routine.",
    ],
    qs: [
      { q: "Where does Marta work?", qEs: "¿Dónde trabaja Marta?", options: ["In a hospital", "In a bookshop", "In a bank", "At home"], a: 1 },
      { q: "How does she go to work?", qEs: "¿Cómo va al trabajo?", options: ["By car", "By bus", "By bicycle", "On foot"], a: 2 },
      { q: "What does she do in the evening?", qEs: "¿Qué hace a la noche?", options: ["She works", "She studies English", "She goes out", "She sleeps early"], a: 1 },
    ],
  },
  {
    id: "r-a2-1", title: "A trip that went wrong", titleEs: "Un viaje que salió mal", t: ["a2", "past"],
    text: [
      "Last August we travelled to Rome for a week. We arrived on Sunday night and the hotel was closed.",
      "We waited outside for an hour, and finally a woman opened the door. She said there was a problem with our booking.",
      "In the end we slept in a different hotel, which was more expensive but much nicer.",
      "The rest of the holiday was perfect: we visited museums, ate a lot of pasta and walked for hours every day.",
    ],
    qs: [
      { q: "When did they arrive?", qEs: "¿Cuándo llegaron?", options: ["Sunday night", "Monday morning", "Saturday", "August 1st"], a: 0 },
      { q: "What was the problem?", qEs: "¿Cuál fue el problema?", options: ["The flight was late", "There was a problem with the booking", "They lost the luggage", "The hotel was dirty"], a: 1 },
      { q: "How was the second hotel?", qEs: "¿Cómo era el segundo hotel?", options: ["Cheaper and worse", "More expensive but nicer", "The same", "Closed too"], a: 1 },
    ],
  },
  {
    id: "r-b1-1", title: "Working from home", titleEs: "Trabajar desde casa", t: ["b1", "work"],
    text: [
      "Since the pandemic, millions of people have started working from home, and many of them do not want to go back.",
      "The main advantage is flexibility: you can organise your day, avoid traffic and spend more time with your family.",
      "However, there are also disadvantages. Some workers say they feel isolated, and it is harder to separate work from private life.",
      "Companies have noticed another problem: new employees learn more slowly when there is nobody sitting next to them.",
      "For this reason, most large companies now offer a hybrid model, with two or three days in the office each week.",
    ],
    qs: [
      { q: "What is presented as the main advantage?", qEs: "¿Cuál es la ventaja principal?", options: ["A higher salary", "Flexibility", "Better equipment", "Shorter hours"], a: 1 },
      { q: "What problem do companies notice with new employees?", qEs: "¿Qué problema notan las empresas?", options: ["They learn more slowly", "They ask for more money", "They arrive late", "They resign"], a: 0 },
      { q: "What is the usual solution today?", qEs: "¿Cuál es la solución habitual hoy?", options: ["Full remote work", "A hybrid model", "Returning five days a week", "Firing new staff"], a: 1 },
    ],
  },
  {
    id: "r-b2-1", title: "The cost of cheap clothes", titleEs: "El costo de la ropa barata", t: ["b2", "opinion"],
    text: [
      "Fast fashion has transformed the way we dress. A T-shirt that would have cost a day's wages fifty years ago can now be bought for the price of a coffee.",
      "This has obvious benefits for consumers, particularly those on low incomes, who can afford clothes that were once out of reach.",
      "Nevertheless, the environmental price is considerable. The industry is responsible for a significant share of global water pollution, and the majority of garments are thrown away within a year.",
      "Critics argue that unless governments introduce stricter regulations, brands will have little incentive to change, since sustainability is expensive and consumers rarely pay more for it.",
      "Others believe the solution lies with buyers themselves: if demand for durable clothing grew, the market would inevitably follow.",
    ],
    qs: [
      { q: "What has fast fashion made possible?", qEs: "¿Qué hizo posible la moda rápida?", options: ["Cheaper clothes for consumers", "Higher wages", "Less pollution", "Longer-lasting garments"], a: 0 },
      { q: "According to critics, what is needed?", qEs: "Según los críticos, ¿qué hace falta?", options: ["Stricter government regulation", "More advertising", "Cheaper prices", "Fewer shops"], a: 0 },
      { q: "What do 'others' believe?", qEs: "¿Qué creen los demás?", options: ["That consumer demand could change the market", "That nothing can be done", "That clothes should be free", "That brands are already sustainable"], a: 0 },
    ],
  },
  {
    id: "r-c1-1", title: "Attention and technology", titleEs: "La atención y la tecnología", t: ["c1", "academic"],
    text: [
      "It has become commonplace to blame smartphones for our shrinking attention spans, yet the evidence is more nuanced than headlines suggest.",
      "Research indicates that people are perfectly capable of sustained concentration when a task is intrinsically rewarding; what collapses is our tolerance for boredom.",
      "In other words, the device does not so much destroy attention as offer a frictionless escape from any moment that fails to entertain us.",
      "Were smartphones to disappear tomorrow, the underlying habit of avoiding discomfort would almost certainly persist in another form.",
      "The practical implication is that self-control strategies focused solely on screen time are unlikely to succeed unless they also address why the discomfort arises in the first place.",
    ],
    qs: [
      { q: "What does the text suggest about smartphones?", qEs: "¿Qué sugiere el texto sobre los celulares?", options: ["They are the only cause of poor attention", "They offer an easy escape from boredom rather than destroying attention", "They improve concentration", "They have no effect at all"], a: 1 },
      { q: "What would happen if smartphones disappeared?", qEs: "¿Qué pasaría si desaparecieran?", options: ["Attention would be restored", "The habit would probably appear in another form", "Nobody would be bored", "Work would stop"], a: 1 },
      { q: "What is the practical conclusion?", qEs: "¿Cuál es la conclusión práctica?", options: ["Limiting screen time alone is not enough", "Screens should be banned", "Boredom is impossible to manage", "Research is useless"], a: 0 },
    ],
  },
];

export const listeningsByTag = (tag?: string) => {
  const f = tag ? LISTENINGS.filter(l => l.t.includes(tag)) : LISTENINGS;
  return f.length ? f : LISTENINGS;
};
export const readingsByTag = (tag?: string) => {
  const f = tag ? READINGS.filter(r => r.t.includes(tag)) : READINGS;
  return f.length ? f : READINGS;
};
