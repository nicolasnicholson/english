// Banco de vocabulario con imagen (emoji), fonética y uso.
export type Vocab = { en: string; ipa: string; es: string; img: string; use: string; useEs: string; t: string[] };

export const VOCAB: Vocab[] = [
  // --- comida / food ---
  { en: "an apple", ipa: "/ən ˈæpəl/", es: "una manzana", img: "🍎", use: "You eat it. It is a red fruit.", useEs: "Se come. Es una fruta roja.", t: ["food", "a1"] },
  { en: "bread", ipa: "/bred/", es: "pan", img: "🍞", use: "You eat it for breakfast with butter.", useEs: "Se come en el desayuno con manteca.", t: ["food", "a1"] },
  { en: "milk", ipa: "/mɪlk/", es: "leche", img: "🥛", use: "You drink it. It comes from cows.", useEs: "Se bebe. Viene de las vacas.", t: ["food", "a1"] },
  { en: "coffee", ipa: "/ˈkɒfi/", es: "café", img: "☕", use: "You drink it in the morning to wake up.", useEs: "Se bebe a la mañana para despertarse.", t: ["food", "a1"] },
  { en: "an egg", ipa: "/ən eɡ/", es: "un huevo", img: "🥚", use: "You cook it for breakfast.", useEs: "Se cocina para el desayuno.", t: ["food", "a1"] },
  { en: "cheese", ipa: "/tʃiːz/", es: "queso", img: "🧀", use: "You put it on a sandwich or pizza.", useEs: "Se pone en un sándwich o en la pizza.", t: ["food", "a1"] },
  { en: "rice", ipa: "/raɪs/", es: "arroz", img: "🍚", use: "You boil it in water and eat it with meat.", useEs: "Se hierve en agua y se come con carne.", t: ["food", "a1"] },
  { en: "meat", ipa: "/miːt/", es: "carne", img: "🥩", use: "You cook it on the grill.", useEs: "Se cocina a la parrilla.", t: ["food", "a1"] },
  { en: "fish", ipa: "/fɪʃ/", es: "pescado / pez", img: "🐟", use: "It swims in the sea and people eat it.", useEs: "Nada en el mar y la gente lo come.", t: ["food", "animals", "a1"] },
  { en: "water", ipa: "/ˈwɔːtə/", es: "agua", img: "💧", use: "You drink it when you are thirsty.", useEs: "Se bebe cuando tenés sed.", t: ["food", "a1"] },
  { en: "a banana", ipa: "/ə bəˈnɑːnə/", es: "una banana", img: "🍌", use: "It is a long yellow fruit.", useEs: "Es una fruta larga y amarilla.", t: ["food", "a1"] },
  { en: "a sandwich", ipa: "/ə ˈsænwɪdʒ/", es: "un sándwich", img: "🥪", use: "You take it to work for lunch.", useEs: "Se lleva al trabajo para almorzar.", t: ["food", "a1"] },
  { en: "soup", ipa: "/suːp/", es: "sopa", img: "🍲", use: "You eat it hot with a spoon in winter.", useEs: "Se come caliente con cuchara en invierno.", t: ["food", "a2"] },
  { en: "a knife", ipa: "/ə naɪf/", es: "un cuchillo", img: "🔪", use: "You use it to cut food.", useEs: "Se usa para cortar comida.", t: ["house", "a1"] },
  { en: "a spoon", ipa: "/ə spuːn/", es: "una cuchara", img: "🥄", use: "You use it to eat soup.", useEs: "Se usa para comer sopa.", t: ["house", "a1"] },
  { en: "a bottle", ipa: "/ə ˈbɒtəl/", es: "una botella", img: "🍾", use: "You keep liquids inside it.", useEs: "Se guardan líquidos adentro.", t: ["house", "a1"] },

  // --- casa / house ---
  { en: "a house", ipa: "/ə haʊs/", es: "una casa", img: "🏠", use: "You live in it with your family.", useEs: "Vivís en ella con tu familia.", t: ["house", "a1"] },
  { en: "a door", ipa: "/ə dɔː/", es: "una puerta", img: "🚪", use: "You open it to go into a room.", useEs: "Se abre para entrar a una habitación.", t: ["house", "a1"] },
  { en: "a window", ipa: "/ə ˈwɪndəʊ/", es: "una ventana", img: "🪟", use: "You look through it and it lets light in.", useEs: "Se mira a través y deja entrar la luz.", t: ["house", "a1"] },
  { en: "a bed", ipa: "/ə bed/", es: "una cama", img: "🛏️", use: "You sleep in it at night.", useEs: "Se duerme en ella de noche.", t: ["house", "a1"] },
  { en: "a chair", ipa: "/ə tʃeə/", es: "una silla", img: "🪑", use: "You sit on it.", useEs: "Te sentás en ella.", t: ["house", "a1"] },
  { en: "a table", ipa: "/ə ˈteɪbəl/", es: "una mesa", img: "🛋️", use: "You put your plate on it to eat.", useEs: "Ponés el plato encima para comer.", t: ["house", "a1"] },
  { en: "a key", ipa: "/ə kiː/", es: "una llave", img: "🔑", use: "You use it to open a door.", useEs: "Se usa para abrir una puerta.", t: ["house", "a1"] },
  { en: "a lamp", ipa: "/ə læmp/", es: "una lámpara", img: "💡", use: "It gives light in a dark room.", useEs: "Da luz en una habitación oscura.", t: ["house", "a1"] },
  { en: "a shower", ipa: "/ə ˈʃaʊə/", es: "una ducha", img: "🚿", use: "You wash your body under it.", useEs: "Te lavás el cuerpo debajo.", t: ["house", "a1"] },
  { en: "a fridge", ipa: "/ə frɪdʒ/", es: "una heladera", img: "🧊", use: "You keep food cold in it.", useEs: "Se guarda la comida fría adentro.", t: ["house", "a2"] },
  { en: "a kitchen", ipa: "/ə ˈkɪtʃɪn/", es: "una cocina", img: "🍳", use: "It is the room where you cook.", useEs: "Es la habitación donde cocinás.", t: ["house", "a1"] },
  { en: "a bathroom", ipa: "/ə ˈbɑːθruːm/", es: "un baño", img: "🛁", use: "You have a shower there.", useEs: "Te duchás ahí.", t: ["house", "a1"] },

  // --- trabajo / work ---
  { en: "a computer", ipa: "/ə kəmˈpjuːtə/", es: "una computadora", img: "💻", use: "You use it to work and send emails.", useEs: "Se usa para trabajar y mandar correos.", t: ["work", "a1"] },
  { en: "a phone", ipa: "/ə fəʊn/", es: "un teléfono", img: "📱", use: "You use it to call people.", useEs: "Se usa para llamar a la gente.", t: ["work", "a1"] },
  { en: "an office", ipa: "/ən ˈɒfɪs/", es: "una oficina", img: "🏢", use: "It is the place where people work.", useEs: "Es el lugar donde trabaja la gente.", t: ["work", "a1"] },
  { en: "a meeting", ipa: "/ə ˈmiːtɪŋ/", es: "una reunión", img: "👥", use: "People talk about work in it.", useEs: "La gente habla de trabajo en ella.", t: ["work", "a2"] },
  { en: "an email", ipa: "/ən ˈiːmeɪl/", es: "un correo electrónico", img: "📧", use: "You send it to a colleague.", useEs: "Se lo mandás a un compañero.", t: ["work", "a1"] },
  { en: "a job interview", ipa: "/ə dʒɒb ˈɪntəvjuː/", es: "una entrevista de trabajo", img: "🤝", use: "A company asks you questions to hire you.", useEs: "Una empresa te hace preguntas para contratarte.", t: ["work", "b1"] },
  { en: "a salary", ipa: "/ə ˈsæləri/", es: "un sueldo", img: "💰", use: "The company pays it to you every month.", useEs: "La empresa te lo paga cada mes.", t: ["work", "b1"] },
  { en: "a deadline", ipa: "/ə ˈdedlaɪn/", es: "una fecha límite", img: "⏳", use: "It is the last day to finish a task.", useEs: "Es el último día para terminar una tarea.", t: ["work", "b1"] },
  { en: "a colleague", ipa: "/ə ˈkɒliːɡ/", es: "un compañero de trabajo", img: "🧑‍💼", use: "This person works with you.", useEs: "Esta persona trabaja con vos.", t: ["work", "a2"] },
  { en: "a report", ipa: "/ə rɪˈpɔːt/", es: "un informe", img: "📊", use: "You write it to explain results.", useEs: "Se escribe para explicar resultados.", t: ["work", "b1"] },
  { en: "a keyboard", ipa: "/ə ˈkiːbɔːd/", es: "un teclado", img: "⌨️", use: "You type on it.", useEs: "Se escribe con él.", t: ["work", "a2"] },

  // --- transporte / transport ---
  { en: "a car", ipa: "/ə kɑː/", es: "un auto", img: "🚗", use: "You drive it on the road.", useEs: "Se maneja por la calle.", t: ["transport", "a1"] },
  { en: "a bus", ipa: "/ə bʌs/", es: "un colectivo", img: "🚌", use: "Many people travel in it in the city.", useEs: "Mucha gente viaja en él por la ciudad.", t: ["transport", "a1"] },
  { en: "a train", ipa: "/ə treɪn/", es: "un tren", img: "🚆", use: "It runs on rails between cities.", useEs: "Va sobre rieles entre ciudades.", t: ["transport", "a1"] },
  { en: "a plane", ipa: "/ə pleɪn/", es: "un avión", img: "✈️", use: "It flies and takes you to another country.", useEs: "Vuela y te lleva a otro país.", t: ["transport", "a1"] },
  { en: "a bicycle", ipa: "/ə ˈbaɪsɪkəl/", es: "una bicicleta", img: "🚲", use: "You ride it and use your legs.", useEs: "Se anda con las piernas.", t: ["transport", "a1"] },
  { en: "a ticket", ipa: "/ə ˈtɪkɪt/", es: "un boleto", img: "🎫", use: "You buy it to travel or enter a show.", useEs: "Se compra para viajar o entrar a un show.", t: ["transport", "a1"] },
  { en: "a taxi", ipa: "/ə ˈtæksi/", es: "un taxi", img: "🚕", use: "You pay a driver to take you somewhere.", useEs: "Le pagás a un chofer para que te lleve.", t: ["transport", "a1"] },
  { en: "a suitcase", ipa: "/ə ˈsuːtkeɪs/", es: "una valija", img: "🧳", use: "You put your clothes in it when you travel.", useEs: "Ponés la ropa adentro cuando viajás.", t: ["travel", "a2"] },

  // --- ciudad / city ---
  { en: "a hospital", ipa: "/ə ˈhɒspɪtəl/", es: "un hospital", img: "🏥", use: "You go there when you are ill.", useEs: "Vas ahí cuando estás enfermo.", t: ["city", "a1"] },
  { en: "a school", ipa: "/ə skuːl/", es: "una escuela", img: "🏫", use: "Children learn there.", useEs: "Los chicos aprenden ahí.", t: ["city", "a1"] },
  { en: "a supermarket", ipa: "/ə ˈsuːpəmɑːkɪt/", es: "un supermercado", img: "🛒", use: "You buy food there.", useEs: "Comprás comida ahí.", t: ["city", "a1"] },
  { en: "a bank", ipa: "/ə bæŋk/", es: "un banco", img: "🏦", use: "You keep your money there.", useEs: "Guardás tu plata ahí.", t: ["city", "a1"] },
  { en: "a restaurant", ipa: "/ə ˈrestrɒnt/", es: "un restaurante", img: "🍽️", use: "You pay to eat a meal there.", useEs: "Pagás para comer ahí.", t: ["city", "a1"] },
  { en: "a park", ipa: "/ə pɑːk/", es: "un parque", img: "🌳", use: "You walk or run there in the open air.", useEs: "Caminás o corrés ahí al aire libre.", t: ["city", "a1"] },
  { en: "a library", ipa: "/ə ˈlaɪbrəri/", es: "una biblioteca", img: "📚", use: "You borrow books there and read quietly.", useEs: "Pedís libros prestados y leés en silencio.", t: ["city", "a2"] },
  { en: "a pharmacy", ipa: "/ə ˈfɑːməsi/", es: "una farmacia", img: "💊", use: "You buy medicine there.", useEs: "Comprás medicamentos ahí.", t: ["city", "a2"] },
  { en: "a street", ipa: "/ə striːt/", es: "una calle", img: "🛣️", use: "Cars drive along it.", useEs: "Los autos circulan por ella.", t: ["city", "a1"] },
  { en: "a bridge", ipa: "/ə brɪdʒ/", es: "un puente", img: "🌉", use: "It crosses a river.", useEs: "Cruza un río.", t: ["city", "a2"] },

  // --- ropa / clothes ---
  { en: "a shirt", ipa: "/ə ʃɜːt/", es: "una camisa", img: "👔", use: "You wear it on your body for work.", useEs: "Se usa en el cuerpo para trabajar.", t: ["clothes", "a1"] },
  { en: "shoes", ipa: "/ʃuːz/", es: "zapatos", img: "👟", use: "You wear them on your feet.", useEs: "Se usan en los pies.", t: ["clothes", "a1"] },
  { en: "a jacket", ipa: "/ə ˈdʒækɪt/", es: "una campera", img: "🧥", use: "You wear it when it is cold.", useEs: "Se usa cuando hace frío.", t: ["clothes", "a1"] },
  { en: "trousers", ipa: "/ˈtraʊzəz/", es: "pantalones", img: "👖", use: "You wear them on your legs.", useEs: "Se usan en las piernas.", t: ["clothes", "a1"] },
  { en: "a hat", ipa: "/ə hæt/", es: "un sombrero", img: "🎩", use: "You wear it on your head.", useEs: "Se usa en la cabeza.", t: ["clothes", "a1"] },
  { en: "a watch", ipa: "/ə wɒtʃ/", es: "un reloj (de pulsera)", img: "⌚", use: "You wear it to know the time.", useEs: "Se usa para saber la hora.", t: ["clothes", "a1"] },

  // --- animales / animals ---
  { en: "a dog", ipa: "/ə dɒɡ/", es: "un perro", img: "🐶", use: "It is a pet and it barks.", useEs: "Es una mascota y ladra.", t: ["animals", "a1"] },
  { en: "a cat", ipa: "/ə kæt/", es: "un gato", img: "🐱", use: "It is a pet and it catches mice.", useEs: "Es una mascota y caza ratones.", t: ["animals", "a1"] },
  { en: "a horse", ipa: "/ə hɔːs/", es: "un caballo", img: "🐴", use: "People ride it in the countryside.", useEs: "La gente lo monta en el campo.", t: ["animals", "a1"] },
  { en: "a bird", ipa: "/ə bɜːd/", es: "un pájaro", img: "🐦", use: "It has wings and it flies.", useEs: "Tiene alas y vuela.", t: ["animals", "a1"] },
  { en: "a cow", ipa: "/ə kaʊ/", es: "una vaca", img: "🐄", use: "It gives milk on a farm.", useEs: "Da leche en una granja.", t: ["animals", "a1"] },

  // --- cuerpo y salud / body & health ---
  { en: "a hand", ipa: "/ə hænd/", es: "una mano", img: "✋", use: "You hold things with it.", useEs: "Agarrás cosas con ella.", t: ["body", "a1"] },
  { en: "the head", ipa: "/ðə hed/", es: "la cabeza", img: "🧠", use: "Your brain is inside it.", useEs: "El cerebro está adentro.", t: ["body", "a1"] },
  { en: "an eye", ipa: "/ən aɪ/", es: "un ojo", img: "👁️", use: "You see with it.", useEs: "Ves con él.", t: ["body", "a1"] },
  { en: "a tooth", ipa: "/ə tuːθ/", es: "un diente", img: "🦷", use: "You bite food with it.", useEs: "Mordés la comida con él.", t: ["body", "a1"] },
  { en: "a doctor", ipa: "/ə ˈdɒktə/", es: "un médico", img: "🩺", use: "This person helps you when you are ill.", useEs: "Esta persona te ayuda cuando estás enfermo.", t: ["body", "jobs", "a1"] },
  { en: "medicine", ipa: "/ˈmedsən/", es: "medicamento", img: "💊", use: "You take it when you are ill.", useEs: "Lo tomás cuando estás enfermo.", t: ["body", "a2"] },

  // --- tiempo y naturaleza / weather & nature ---
  { en: "the sun", ipa: "/ðə sʌn/", es: "el sol", img: "☀️", use: "It gives light and heat in the day.", useEs: "Da luz y calor durante el día.", t: ["weather", "a1"] },
  { en: "rain", ipa: "/reɪn/", es: "lluvia", img: "🌧️", use: "It falls from the clouds and you need an umbrella.", useEs: "Cae de las nubes y necesitás paraguas.", t: ["weather", "a1"] },
  { en: "snow", ipa: "/snəʊ/", es: "nieve", img: "❄️", use: "It is white and it falls when it is very cold.", useEs: "Es blanca y cae cuando hace mucho frío.", t: ["weather", "a1"] },
  { en: "the wind", ipa: "/ðə wɪnd/", es: "el viento", img: "🌬️", use: "It moves the trees and your hair.", useEs: "Mueve los árboles y tu pelo.", t: ["weather", "a2"] },
  { en: "a cloud", ipa: "/ə klaʊd/", es: "una nube", img: "☁️", use: "It is white or grey in the sky.", useEs: "Es blanca o gris en el cielo.", t: ["weather", "a1"] },
  { en: "the sea", ipa: "/ðə siː/", es: "el mar", img: "🌊", use: "It is big, blue and full of salt water.", useEs: "Es grande, azul y de agua salada.", t: ["nature", "a1"] },
  { en: "a mountain", ipa: "/ə ˈmaʊntɪn/", es: "una montaña", img: "⛰️", use: "It is very high and you climb it.", useEs: "Es muy alta y se escala.", t: ["nature", "a1"] },
  { en: "a tree", ipa: "/ə triː/", es: "un árbol", img: "🌲", use: "It is a big plant with leaves.", useEs: "Es una planta grande con hojas.", t: ["nature", "a1"] },
  { en: "fire", ipa: "/ˈfaɪə/", es: "fuego", img: "🔥", use: "It is hot and it burns.", useEs: "Es caliente y quema.", t: ["nature", "a1"] },

  // --- objetos / everyday objects ---
  { en: "a book", ipa: "/ə bʊk/", es: "un libro", img: "📖", use: "You read it.", useEs: "Se lee.", t: ["objects", "a1"] },
  { en: "a pen", ipa: "/ə pen/", es: "una lapicera", img: "🖊️", use: "You write with it.", useEs: "Se escribe con ella.", t: ["objects", "a1"] },
  { en: "a bag", ipa: "/ə bæɡ/", es: "una bolsa / bolso", img: "👜", use: "You carry your things in it.", useEs: "Llevás tus cosas adentro.", t: ["objects", "a1"] },
  { en: "money", ipa: "/ˈmʌni/", es: "dinero", img: "💵", use: "You pay with it.", useEs: "Se paga con él.", t: ["objects", "a1"] },
  { en: "an umbrella", ipa: "/ən ʌmˈbrelə/", es: "un paraguas", img: "☂️", use: "You open it when it rains.", useEs: "Se abre cuando llueve.", t: ["objects", "a1"] },
  { en: "a camera", ipa: "/ə ˈkæmərə/", es: "una cámara", img: "📷", use: "You take photos with it.", useEs: "Se sacan fotos con ella.", t: ["objects", "a2"] },
  { en: "a clock", ipa: "/ə klɒk/", es: "un reloj (de pared)", img: "🕐", use: "It shows the time on the wall.", useEs: "Muestra la hora en la pared.", t: ["objects", "a1"] },
  { en: "a map", ipa: "/ə mæp/", es: "un mapa", img: "🗺️", use: "You look at it to find the way.", useEs: "Lo mirás para encontrar el camino.", t: ["objects", "a2"] },

  // --- profesiones / jobs ---
  { en: "a teacher", ipa: "/ə ˈtiːtʃə/", es: "un maestro", img: "👩‍🏫", use: "This person explains lessons to students.", useEs: "Esta persona explica lecciones a los alumnos.", t: ["jobs", "a1"] },
  { en: "a nurse", ipa: "/ə nɜːs/", es: "un enfermero", img: "👩‍⚕️", use: "This person takes care of patients.", useEs: "Esta persona cuida a los pacientes.", t: ["jobs", "a1"] },
  { en: "a driver", ipa: "/ə ˈdraɪvə/", es: "un conductor", img: "🚙", use: "This person drives a vehicle for a living.", useEs: "Esta persona maneja un vehículo para vivir.", t: ["jobs", "a1"] },
  { en: "a cook", ipa: "/ə kʊk/", es: "un cocinero", img: "👨‍🍳", use: "This person prepares food in a restaurant.", useEs: "Esta persona prepara comida en un restaurante.", t: ["jobs", "a1"] },
  { en: "an engineer", ipa: "/ən ˌendʒɪˈnɪə/", es: "un ingeniero", img: "🛠️", use: "This person designs and builds machines.", useEs: "Esta persona diseña y construye máquinas.", t: ["jobs", "a2"] },
  { en: "a lawyer", ipa: "/ə ˈlɔːjə/", es: "un abogado", img: "⚖️", use: "This person knows the law and defends you.", useEs: "Esta persona sabe de leyes y te defiende.", t: ["jobs", "b1"] },
];

export const vocabByTag = (tag?: string) => {
  const f = tag ? VOCAB.filter(v => v.t.includes(tag)) : VOCAB;
  return f.length ? f : VOCAB;
};
