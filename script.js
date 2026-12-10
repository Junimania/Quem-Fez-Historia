const personalities = [
  {
    id: "machado",
    image: "imagens/machado.jpg",
    name: "Machado de Assis",
    country: "Brasil",
    area: "Literatura",
    group: "Humanidades",
    birth: 1839,
    century: "Século XIX",
    contributionType: "Literatura",
    contribution: "Foi um dos maiores escritores da literatura brasileira e fundador da Academia Brasileira de Letras, da qual foi o primeiro presidente.",
    facts: [
      "Seu nome completo era Joaquim Maria Machado de Assis.",
      "Nasceu no Rio de Janeiro, em 1839.",
      "Escreveu romances, contos, crônicas, poemas e peças teatrais.",
      "Entre suas obras mais conhecidas estão Dom Casmurro e Memórias Póstumas de Brás Cubas.",
      "Foi um dos fundadores da Academia Brasileira de Letras."
    ],
    sources: "Academia Brasileira de Letras; Biblioteca Nacional; Enciclopédia Itaú Cultural."
  },
  {
    id: "maria-firmina",
    image: "imagens/maria-firmina.jpg",
    name: "Maria Firmina dos Reis",
    country: "Brasil",
    area: "Literatura",
    group: "Humanidades",
    birth: 1822,
    century: "Século XIX",
    contributionType: "Literatura",
    contribution: "Escritora maranhense, autora de Úrsula, romance publicado em 1859 e considerado um marco da literatura abolicionista brasileira.",
    facts: [
      "Nasceu no Maranhão, em 1822.",
      "Foi professora e escritora.",
      "Publicou o romance Úrsula em 1859.",
      "Sua obra apresenta críticas à escravidão e dá voz a personagens negros.",
      "É reconhecida como uma das pioneiras da literatura afro-brasileira."
    ],
    sources: "Academia Maranhense de Letras; Biblioteca Nacional; estudos de literatura brasileira."
  },
  {
    id: "carolina",
    image: "imagens/carolina.jpg",
    name: "Carolina Maria de Jesus",
    country: "Brasil",
    area: "Literatura",
    group: "Humanidades",
    birth: 1914,
    century: "Século XX",
    contributionType: "Literatura",
    contribution: "Escritora brasileira conhecida por registrar o cotidiano da favela e a desigualdade social em obras como Quarto de Despejo.",
    facts: [
      "Nasceu em Sacramento, Minas Gerais, em 1914.",
      "Trabalhou como catadora de papel.",
      "Registrava em diários suas experiências e observações sociais.",
      "Seu livro mais conhecido é Quarto de Despejo, publicado em 1960.",
      "Sua obra ganhou reconhecimento no Brasil e em outros países."
    ],
    sources: "Instituto Moreira Salles; Biblioteca Nacional; Enciclopédia Itaú Cultural."
  },
  {
    id: "abdias",
    image: "imagens/abdias.jpg",
    name: "Abdias do Nascimento",
    country: "Brasil",
    area: "Ativismo",
    group: "Humanidades",
    birth: 1914,
    century: "Século XX",
    contributionType: "Direitos civis",
    contribution: "Atuou na luta contra o racismo, fundou o Teatro Experimental do Negro e teve importante papel na valorização da cultura afro-brasileira.",
    facts: [
      "Nasceu em Franca, São Paulo, em 1914.",
      "Foi ator, dramaturgo, artista, professor e ativista.",
      "Fundou o Teatro Experimental do Negro em 1944.",
      "Defendeu a participação de artistas negros no teatro e na sociedade.",
      "Também atuou na política e na defesa dos direitos humanos."
    ],
    sources: "Ipeafro; Fundação Cultural Palmares; Senado Federal."
  },
  {
    id: "milton",
    image: "imagens/milton.jpg",
    name: "Milton Santos",
    country: "Brasil",
    area: "Geografia",
    group: "Ciências",
    birth: 1926,
    century: "Século XX",
    contributionType: "Ciência",
    contribution: "Geógrafo brasileiro que transformou os estudos sobre espaço geográfico, globalização e desigualdades sociais.",
    facts: [
      "Nasceu em Brotas de Macaúbas, Bahia, em 1926.",
      "Foi professor e pesquisador.",
      "Estudou as relações entre sociedade, economia e espaço geográfico.",
      "Recebeu o Prêmio Vautrin Lud em 1994.",
      "É considerado um dos principais geógrafos brasileiros."
    ],
    sources: "Universidade de São Paulo; Associação dos Geógrafos Brasileiros; Fundação Biblioteca Nacional."
  },
  {
    id: "lelia",
    image: "imagens/lelia.jpg",
    name: "Lélia Gonzalez",
    country: "Brasil",
    area: "Ativismo",
    group: "Humanidades",
    birth: 1935,
    century: "Século XX",
    contributionType: "Direitos civis",
    contribution: "Intelectual e ativista que contribuiu para o pensamento feminista negro e para os debates sobre racismo e cultura brasileira.",
    facts: [
      "Nasceu em Belo Horizonte, em 1935.",
      "Foi professora, filósofa e antropóloga.",
      "Estudou as relações entre racismo, gênero e sociedade.",
      "Participou de movimentos sociais e da luta antirracista.",
      "Sua produção intelectual influenciou o feminismo negro no Brasil."
    ],
    sources: "Instituto Lélia Gonzalez; Fundação Perseu Abramo; estudos acadêmicos sobre feminismo negro."
  },
  {
    id: "katherine",
    image: "imagens/katherine.jpg",
    name: "Katherine Johnson",
    country: "Estados Unidos",
    area: "Matemática",
    group: "Ciências",
    birth: 1918,
    century: "Século XX",
    contributionType: "Ciência",
    contribution: "Matemática da NASA cujos cálculos contribuíram para missões espaciais tripuladas dos Estados Unidos.",
    facts: [
      "Nasceu em White Sulphur Springs, em 1918.",
      "Trabalhou como matemática na NASA e em sua antecessora, a NACA.",
      "Realizou cálculos fundamentais para trajetórias de voos espaciais.",
      "Seus cálculos foram importantes para a missão de John Glenn em 1962.",
      "Recebeu a Medalha Presidencial da Liberdade em 2015."
    ],
    sources: "NASA; National Women's History Museum; Encyclopaedia Britannica."
  },
  {
    id: "mandela",
    image: "imagens/mandela.jpg",
    name: "Nelson Mandela",
    country: "África do Sul",
    area: "Política",
    group: "Humanidades",
    birth: 1918,
    century: "Século XX",
    contributionType: "Direitos civis",
    contribution: "Liderou a luta contra o apartheid na África do Sul e tornou-se o primeiro presidente negro do país eleito em uma eleição democrática multirracial.",
    facts: [
      "Nasceu em Mvezo, na África do Sul, em 1918.",
      "Foi advogado e líder político.",
      "Lutou contra o sistema de segregação racial conhecido como apartheid.",
      "Recebeu o Nobel da Paz em 1993, junto com Frederik de Klerk.",
      "Foi presidente da África do Sul entre 1994 e 1999."
    ],
    sources: "Nobel Prize; Nelson Mandela Foundation; Encyclopaedia Britannica."
  },
  {
    id: "rosa",
    image: "imagens/rosa.jpg",
    name: "Rosa Parks",
    country: "Estados Unidos",
    area: "Ativismo",
    group: "Humanidades",
    birth: 1913,
    century: "Século XX",
    contributionType: "Direitos civis",
    contribution: "Sua resistência à segregação racial nos transportes públicos tornou-se um símbolo do movimento pelos direitos civis nos Estados Unidos.",
    facts: [
      "Nasceu no Alabama, em 1913.",
      "Foi ativista dos direitos civis.",
      "Em 1955, recusou-se a ceder seu assento a um passageiro branco em um ônibus segregado.",
      "Sua prisão ajudou a impulsionar o boicote aos ônibus de Montgomery.",
      "Recebeu a Medalha de Ouro do Congresso dos Estados Unidos."
    ],
    sources: "Rosa and Raymond Parks Institute; Library of Congress; National Women's History Museum."
  },
  {
    id: "mlk",
    image: "imagens/mlk.jpg",
    name: "Martin Luther King Jr.",
    country: "Estados Unidos",
    area: "Ativismo",
    group: "Humanidades",
    birth: 1929,
    century: "Século XX",
    contributionType: "Direitos civis",
    contribution: "Líder do movimento pelos direitos civis nos Estados Unidos, conhecido por defender a igualdade racial por meio de ações não violentas.",
    facts: [
      "Nasceu em Atlanta, Geórgia, em 1929.",
      "Foi pastor e ativista.",
      "Defendeu a resistência não violenta contra a segregação racial.",
      "Recebeu o Nobel da Paz em 1964.",
      "É conhecido pelo discurso histórico 'I Have a Dream'."
    ],
    sources: "The King Center; Nobel Prize; National Park Service."
  },
  {
    id: "obama",
    image: "imagens/obama.jpg",
    name: "Barack Obama",
    country: "Estados Unidos",
    area: "Política",
    group: "Humanidades",
    birth: 1961,
    century: "Século XX",
    contributionType: "Política",
    contribution: "Foi o 44º presidente dos Estados Unidos e o primeiro homem negro a ocupar a presidência do país.",
    facts: [
      "Nasceu em Honolulu, no Havaí, em 1961.",
      "Foi advogado e senador.",
      "Assumiu a presidência dos Estados Unidos em 2009.",
      "Foi reeleito em 2012.",
      "Recebeu o Nobel da Paz em 2009."
    ],
    sources: "Obama Presidential Library; The White House Historical Association; Nobel Prize."
  },
  {
    id: "maya",
    image: "imagens/maya.jpg",
    name: "Maya Angelou",
    country: "Estados Unidos",
    area: "Literatura",
    group: "Humanidades",
    birth: 1928,
    century: "Século XX",
    contributionType: "Literatura",
    contribution: "Escritora, poeta e ativista conhecida por suas obras autobiográficas e por sua influência na literatura e na cultura norte-americana.",
    facts: [
      "Nasceu em St. Louis, Missouri, em 1928.",
      "Foi escritora, poeta, atriz e ativista.",
      "Sua autobiografia mais conhecida é I Know Why the Caged Bird Sings.",
      "Abordou temas como identidade, racismo e superação.",
      "Recebeu a Medalha Presidencial da Liberdade em 2011."
    ],
    sources: "Maya Angelou Official Website; Poetry Foundation; Encyclopaedia Britannica."
  },
  {
    id: "oprah",
    image: "imagens/oprah.jpg",
    name: "Oprah Winfrey",
    country: "Estados Unidos",
    area: "Comunicação",
    group: "Humanidades",
    birth: 1954,
    century: "Século XX",
    contributionType: "Comunicação",
    contribution: "Apresentadora, produtora e empresária que se tornou uma das figuras mais influentes da televisão e da comunicação.",
    facts: [
      "Nasceu no Mississippi, em 1954.",
      "Começou sua carreira na comunicação ainda jovem.",
      "Apresentou o programa The Oprah Winfrey Show por décadas.",
      "Fundou uma empresa de produção e comunicação.",
      "Criou iniciativas de apoio à educação, incluindo uma escola para meninas na África do Sul."
    ],
    sources: "Oprah Winfrey Official Website; National Women's History Museum; Encyclopaedia Britannica."
  },
  {
    id: "simone",
    image: "imagens/simone.jpg",
    name: "Simone Biles",
    country: "Estados Unidos",
    area: "Ginástica",
    group: "Esportes",
    birth: 1997,
    century: "Século XX",
    contributionType: "Esporte",
    contribution: "Ginasta artística reconhecida por suas conquistas olímpicas e mundiais e por movimentos que ampliaram a dificuldade técnica do esporte.",
    facts: [
      "Nasceu em Columbus, Ohio, em 1997.",
      "É uma das ginastas mais premiadas da história.",
      "Conquistou medalhas em Jogos Olímpicos e campeonatos mundiais.",
      "Diversos movimentos da ginástica levam seu sobrenome.",
      "Também defende a importância da saúde mental no esporte."
    ],
    sources: "International Olympic Committee; USA Gymnastics; Encyclopaedia Britannica."
  },
  {
    id: "bolt",
    image: "imagens/bolt.jpg",
    name: "Usain Bolt",
    country: "Jamaica",
    area: "Atletismo",
    group: "Esportes",
    birth: 1986,
    century: "Século XX",
    contributionType: "Esporte",
    contribution: "Velocista jamaicano que estabeleceu recordes mundiais nos 100 e 200 metros rasos e marcou a história do atletismo.",
    facts: [
      "Nasceu em Sherwood Content, Jamaica, em 1986.",
      "É conhecido como um dos maiores velocistas da história.",
      "Conquistou oito medalhas de ouro olímpicas.",
      "Detém os recordes mundiais dos 100 e 200 metros rasos.",
      "Conquistou títulos olímpicos em três edições consecutivas."
    ],
    sources: "World Athletics; International Olympic Committee; Encyclopaedia Britannica."
  },
  {
    id: "bob",
    image: "imagens/bob.jpg",
    name: "Bob Marley",
    country: "Jamaica",
    area: "Música",
    group: "Artes",
    birth: 1945,
    century: "Século XX",
    contributionType: "Música",
    contribution: "Cantor e compositor jamaicano que ajudou a popularizar o reggae internacionalmente e levou mensagens sociais e culturais por meio da música.",
    facts: [
      "Nasceu em Nine Mile, Jamaica, em 1945.",
      "Foi um dos principais nomes da música reggae.",
      "Fez parte do grupo The Wailers.",
      "Suas canções abordavam temas sociais, culturais e espirituais.",
      "É reconhecido mundialmente por sua influência musical."
    ],
    sources: "Bob Marley Official Website; Grammy; Encyclopaedia Britannica."
  },
  {
    id: "chimamanda",
    image: "imagens/chimamanda.jpg",
    name: "Chimamanda Ngozi Adichie",
    country: "Nigéria",
    area: "Literatura",
    group: "Humanidades",
    birth: 1977,
    century: "Século XX",
    contributionType: "Literatura",
    contribution: "Escritora nigeriana cujas obras discutem identidade, cultura, desigualdade e experiências africanas contemporâneas.",
    facts: [
      "Nasceu em Enugu, na Nigéria, em 1977.",
      "É autora de romances, contos e ensaios.",
      "Entre suas obras estão Americanah e Meio Sol Amarelo.",
      "Seu discurso sobre o perigo de uma história única ganhou grande repercussão.",
      "Recebeu reconhecimento internacional por sua produção literária."
    ],
    sources: "Chimamanda Ngozi Adichie Official Website; PEN; Encyclopaedia Britannica."
  },
  {
    id: "wangari",
    image: "imagens/wangari.jpg",
    name: "Wangari Maathai",
    country: "Quênia",
    area: "Meio ambiente",
    group: "Ciências",
    birth: 1940,
    century: "Século XX",
    contributionType: "Meio ambiente",
    contribution: "Ambientalista queniana que fundou o Movimento Cinturão Verde, unindo preservação ambiental, participação comunitária e direitos das mulheres.",
    facts: [
      "Nasceu em Nyeri, no Quênia, em 1940.",
      "Foi bióloga e professora.",
      "Fundou o Movimento Cinturão Verde em 1977.",
      "A iniciativa incentivou o plantio de árvores e a participação comunitária.",
      "Recebeu o Nobel da Paz em 2004."
    ],
    sources: "The Green Belt Movement; Nobel Prize; Wangari Maathai Foundation."
  },
  {
    id: "soyinka",
    image: "imagens/soyinka.jpg",
    name: "Wole Soyinka",
    country: "Nigéria",
    area: "Literatura",
    group: "Humanidades",
    birth: 1934,
    century: "Século XX",
    contributionType: "Literatura",
    contribution: "Escritor, dramaturgo e poeta nigeriano que se tornou o primeiro africano a receber o Nobel de Literatura.",
    facts: [
      "Nasceu em Abeokuta, Nigéria, em 1934.",
      "Escreveu peças de teatro, poemas, ensaios e romances.",
      "Suas obras abordam política, cultura e sociedade.",
      "Recebeu o Nobel de Literatura em 1986.",
      "Também atuou na defesa da liberdade de expressão."
    ],
    sources: "Nobel Prize; The Wole Soyinka Centre; Encyclopaedia Britannica."
  },
  {
    id: "tutu",
    image: "imagens/tutu.jpg",
    name: "Desmond Tutu",
    country: "África do Sul",
    area: "Ativismo",
    group: "Humanidades",
    birth: 1931,
    century: "Século XX",
    contributionType: "Direitos civis",
    contribution: "Arcebispo e ativista sul-africano que combateu o apartheid e defendeu a reconciliação e os direitos humanos.",
    facts: [
      "Nasceu em Klerksdorp, África do Sul, em 1931.",
      "Foi arcebispo anglicano.",
      "Tornou-se uma das vozes internacionais contra o apartheid.",
      "Recebeu o Nobel da Paz em 1984.",
      "Presidiu a Comissão da Verdade e Reconciliação da África do Sul."
    ],
    sources: "Desmond and Leah Tutu Legacy Foundation; Nobel Prize; Encyclopaedia Britannica."
  }
];

const STORAGE_KEY = "quemFezHistoria_collection_v1";

let currentMode = "classic";
let secretPerson = null;
let guesses = [];
let gameFinished = false;
let discovered = loadDiscovered();

const elements = {
  pages: document.querySelectorAll(".page"),
  navLinks: document.querySelectorAll(".nav-link"),
  guessForm: document.getElementById("guess-form"),
  guessInput: document.getElementById("guess-input"),
  guessResults: document.getElementById("guess-results"),
  gameMessage: document.getElementById("game-message"),
  attemptCounter: document.getElementById("attempt-counter"),
  scoreCounter: document.getElementById("score-counter"),
  answerPanel: document.getElementById("answer-panel"),
  personalityGrid: document.getElementById("personality-grid"),
  collectionSearch: document.getElementById("collection-search"),
  areaFilter: document.getElementById("area-filter"),
  collectionCount: document.getElementById("collection-count"),
  modal: document.getElementById("personality-modal"),
  modalClose: document.getElementById("modal-close"),
  menuToggle: document.getElementById("menu-toggle"),
  nav: document.getElementById("main-nav"),
  mascotMessage: document.getElementById("mascot-message"),
  soundToggle: document.getElementById("sound-toggle"),
  modalImage: document.getElementById("modal-image")
};

function loadDiscovered() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveDiscovered() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(discovered));
  } catch (error) {
    console.warn("Não foi possível salvar a coleção neste navegador.", error);
  }
}

function showPage(pageId) {
  elements.pages.forEach(page => {
    page.classList.toggle("active", page.id === pageId);
  });

  elements.navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  elements.nav.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

if (pageId === "collection") {
  renderCollection();
}

if (pageId === "image-credits") {
  renderImageCredits();
}
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

elements.menuToggle.addEventListener("click", () => {
  elements.nav.classList.toggle("open");
});

function normalizeText(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getPersonByName(name) {
  const normalized = normalizeText(name);
  return personalities.find(person => normalizeText(person.name) === normalized);
}

function getScore() {
  if (guesses.length === 0) return 100;
  return Math.max(10, 100 - guesses.length * 10);
}

function updateStats() {
  if (currentMode === "classic") {
    elements.attemptCounter.textContent = `Tentativas: ${guesses.length}/6`;
    elements.scoreCounter.textContent = "Modo clássico";
  } else {
    elements.attemptCounter.textContent = `Tentativas: ${guesses.length}`;
    elements.scoreCounter.textContent = `Pontuação: ${getScore()}`;
  }
}

let soundEnabled = true;
let audioContext = null;

function playTone(kind = "tap") {
  if (!soundEnabled) return;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioContext = audioContext || new AudioContextClass();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;

    const notes =
      kind === "win" ? [660, 880, 1046] :
      kind === "error" ? [220, 180] :
      [520];

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(notes[0], now);

    notes.slice(1).forEach((note, index) => {
      oscillator.frequency.setValueAtTime(
        note,
        now + (index + 1) * 0.11
      );
    });

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + notes.length * 0.12
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + notes.length * 0.13);
  } catch (error) {
    // O jogo continua normalmente se o navegador bloquear áudio.
  }
}

function mascotReaction(message, type = "") {
  elements.mascotMessage.textContent = message;

  document.querySelector(".mascot-stage").classList.remove(
    "mascot-happy",
    "mascot-thinking",
    "mascot-sad"
  );

  if (type === "success") {
    document.querySelector(".mascot-stage").classList.add("mascot-happy");
  } else if (type === "error") {
    document.querySelector(".mascot-stage").classList.add("mascot-sad");
  } else {
    document.querySelector(".mascot-stage").classList.add("mascot-thinking");
  }
}

function setMessage(message, type = "") {
  elements.gameMessage.textContent = message;
  elements.gameMessage.className = "game-message sr-only";

  if (type) {
    elements.gameMessage.classList.add(type);
  }

  mascotReaction(message, type);
}

function startNewGame() {
  secretPerson = personalities[
    Math.floor(Math.random() * personalities.length)
  ];

  guesses = [];
  gameFinished = false;

  elements.guessResults.innerHTML = `
    <tr class="empty-row">
      <td colspan="6">Suas tentativas aparecerão aqui.</td>
    </tr>
  `;

  elements.answerPanel.classList.add("hidden");
  elements.answerPanel.innerHTML = "";

  elements.guessInput.value = "";
  elements.guessInput.disabled = false;

  setMessage("Nova personalidade sorteada! Faça seu primeiro palpite.");

  updateStats();
}

function getCellClass(type) {
  if (type === "correct") return "correct";
  if (type === "partial") return "partial";
  return "wrong";
}

function compareExact(guessValue, secretValue) {
  if (guessValue === secretValue) return "correct";
  return "wrong";
}

function compareArea(guess, secret) {
  if (guess.area === secret.area) return "correct";
  if (guess.group === secret.group) return "partial";
  return "wrong";
}

function compareBirth(guess, secret) {
  if (guess.birth === secret.birth) {
    return {
      className: "correct",
      arrow: ""
    };
  }

  if (guess.birth < secret.birth) {
    return {
      className: "wrong",
      arrow: "↑"
    };
  }

  return {
    className: "wrong",
    arrow: "↓"
  };
}

function createCell(content, className) {
  const cell = document.createElement("td");

  cell.className = className;
  cell.textContent = content;

  return cell;
}

function renderGuess(guess) {
  const row = document.createElement("tr");

  const birthComparison = compareBirth(guess, secretPerson);

  const nameCell = document.createElement("td");
  nameCell.className = "guess-person-cell wrong";

  const portrait = document.createElement("img");

  portrait.className = "guess-portrait";
  portrait.src = guess.image;
  portrait.alt = `Retrato de ${guess.name}`;

  portrait.onerror = () => {
    portrait.remove();
    nameCell.classList.add("portrait-missing");
  };

  const nameWrap = document.createElement("div");
  nameWrap.className = "guess-person-inner";

  const name = document.createElement("span");
  name.textContent = guess.name;

  nameWrap.append(portrait, name);
  nameCell.appendChild(nameWrap);

  row.appendChild(nameCell);

  row.appendChild(createCell(
    guess.country,
    getCellClass(compareExact(guess.country, secretPerson.country))
  ));

  row.appendChild(createCell(
    guess.area,
    getCellClass(compareArea(guess, secretPerson))
  ));

  row.appendChild(createCell(
    `${guess.birth} ${birthComparison.arrow}`,
    birthComparison.className
  ));

  row.appendChild(createCell(
    guess.century,
    getCellClass(compareExact(guess.century, secretPerson.century))
  ));

  row.appendChild(createCell(
    guess.contributionType,
    getCellClass(
      compareExact(
        guess.contributionType,
        secretPerson.contributionType
      )
    )
  ));

  row.classList.add("guess-reveal");

  Array.from(row.children).forEach((cell, index) => {
    cell.style.animationDelay = `${index * 105}ms`;
  });

  if (guesses.length === 1) {
    elements.guessResults.innerHTML = "";
  }

  elements.guessResults.prepend(row);
}

function addToCollection(person) {
  if (!discovered.includes(person.id)) {
    discovered.push(person.id);
    saveDiscovered();
  }
}

function renderSourceLinks(person) {
  return person.sources
    .split(";")
    .map(source => source.trim())
    .filter(Boolean)
    .map(source => {
      const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(source + " " + person.name);

      return `
        <li>
          <a
            href="${url}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${source} ↗
          </a>
        </li>
      `;
    })
    .join("");
}

function showDiscoveryCard(won, points = 0) {
  const facts = personFactsMarkup(secretPerson);

  elements.answerPanel.innerHTML = `
    <article class="discovery-card">

      <div class="discovery-topline">
        ${won
          ? "✦ PERSONALIDADE DESCOBERTA ✦"
          : "✦ RESPOSTA DA RODADA ✦"}
      </div>

      <div class="discovery-main">

        <img
          class="discovery-portrait"
          src="${secretPerson.image}"
          alt="Retrato de ${secretPerson.name}"
          onerror="
            this.classList.add('image-unavailable');
            this.alt='Imagem não adicionada';
            this.src='';
          "
        >

        <div>
          <span class="eyebrow">
            ${secretPerson.country} • ${secretPerson.area}
          </span>

          <h2>${secretPerson.name}</h2>

          <p class="discovery-contribution">
            ${secretPerson.contribution}
          </p>

          ${
            won
              ? `<span class="discovery-points">
                   ${
                     currentMode === "classic"
                       ? "Vitória no modo clássico"
                       : `${points} pontos conquistados`
                   }
                 </span>`
              : `<span class="discovery-points">
                   Continue aprendendo e tente outra rodada!
                 </span>`
          }
        </div>

      </div>

      <div class="discovery-details">

        <section>
          <h3>Você sabia?</h3>
          <ul>${facts}</ul>
        </section>

        <section>
          <h3>Fontes e referências</h3>

          <ul class="source-list">
            ${renderSourceLinks(secretPerson)}
          </ul>

          <p class="source-note">
            Os links abrem uma busca pelo nome da instituição e da
            personalidade. Confira a página consultada e registre a
            referência final no trabalho.
          </p>
        </section>

      </div>

      <button
        class="secondary-button discovery-collection-button"
        id="view-answer-person"
      >
        Ver ficha completa
      </button>

    </article>
  `;

  elements.answerPanel.classList.remove("hidden");

  document
    .getElementById("view-answer-person")
    .addEventListener("click", () => {
      openPersonModal(secretPerson);
    });
}

function personFactsMarkup(person) {
  return person.facts
    .map(fact => `<li>${escapeHTML(fact)}</li>`)
    .join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function finishGame(won) {
  gameFinished = true;
  elements.guessInput.disabled = true;

  if (won) {
    addToCollection(secretPerson);

    const points =
      currentMode === "classic"
        ? 100
        : getScore();

    setMessage(
      `Parabéns! Você descobriu ${secretPerson.name}!`,
      "success"
    );

    playTone("win");
    showDiscoveryCard(true, points);

  } else {
    setMessage(
      `Suas tentativas acabaram. A personalidade era ${secretPerson.name}.`,
      "error"
    );

    playTone("error");
    showDiscoveryCard(false);
  }

  updateStats();
}

function submitGuess(event) {
  event.preventDefault();

  if (gameFinished) {
    setMessage(
      "Esta rodada terminou. Inicie uma nova rodada para jogar novamente.",
      "error"
    );
    return;
  }

  const guess = getPersonByName(elements.guessInput.value);

  if (!guess) {
    setMessage(
      "Não encontrei essa personalidade. Escolha um nome da lista.",
      "error"
    );
    return;
  }

  if (guesses.some(item => item.id === guess.id)) {
    setMessage(
      "Você já tentou essa personalidade nesta rodada. Escolha outra.",
      "error"
    );
    return;
  }

  guesses.push(guess);

  playTone("tap");
  renderGuess(guess);

  elements.guessInput.value = "";

  if (guess.id === secretPerson.id) {
    finishGame(true);
    return;
  }

  if (currentMode === "classic" && guesses.length >= 6) {
    finishGame(false);
    return;
  }

  if (currentMode === "infinite") {
    setMessage(
      `Ainda não! Você pode continuar tentando. Sua pontuação atual é ${getScore()} pontos.`
    );
  } else {
    setMessage(
      `Ainda não! Analise as cores e as setas. Você tem ${6 - guesses.length} tentativa(s) restante(s).`
    );
  }

  updateStats();
}

elements.guessForm.addEventListener("submit", submitGuess);

document
  .getElementById("new-game-button")
  .addEventListener("click", startNewGame);

document.querySelectorAll(".mode-button").forEach(button => {
  button.addEventListener("click", () => {
    currentMode = button.dataset.mode;

    document.querySelectorAll(".mode-button").forEach(item => {
      item.classList.toggle("selected", item === button);
    });

    startNewGame();
  });
});

function populateNameSuggestions() {
  const datalist = document.getElementById("personality-options");

  personalities.forEach(person => {
    const option = document.createElement("option");

    option.value = person.name;

    datalist.appendChild(option);
  });
}

function populateAreaFilter() {
  const areas = [
    ...new Set(personalities.map(person => person.area))
  ].sort();

  areas.forEach(area => {
    const option = document.createElement("option");

    option.value = area;
    option.textContent = area;

    elements.areaFilter.appendChild(option);
  });
}

function renderCollection() {
  const search = normalizeText(elements.collectionSearch.value);
  const area = elements.areaFilter.value;

  const filtered = personalities.filter(person => {
    const matchesSearch =
      normalizeText(person.name).includes(search);

    const matchesArea =
      !area || person.area === area;

    return matchesSearch && matchesArea;
  });

  elements.personalityGrid.innerHTML = "";

  filtered.forEach(person => {
    const isDiscovered = discovered.includes(person.id);

    const card = document.createElement("button");

    card.className = "personality-card";
    card.type = "button";

    card.innerHTML = `
      <img
        class="collection-portrait"
        src="${person.image}"
        alt="Retrato de ${person.name}"
        onerror="
          this.classList.add('image-unavailable');
          this.alt='Adicione uma imagem na pasta imagens';
          this.src='';
        "
      >

      <div class="card-top">

        <span class="area-tag">
          ${person.area}
        </span>

        <span class="${isDiscovered ? "discovered-tag" : "area-tag"}">
          ${isDiscovered ? "✓ Descoberta" : "Personalidade"}
        </span>

      </div>

      <h3>${person.name}</h3>

      <p>${person.country} • ${person.birth}</p>

      <p>${person.contribution}</p>
    `;

    card.addEventListener("click", () => {
      openPersonModal(person);
    });

    elements.personalityGrid.appendChild(card);
  });

  elements.collectionCount.textContent =
    `${filtered.length} personalidade(s) • ${discovered.length} descoberta(s)`;

  if (filtered.length === 0) {
    elements.personalityGrid.innerHTML =
      `<p class="muted">Nenhuma personalidade encontrada.</p>`;
  }
}

elements.collectionSearch.addEventListener("input", renderCollection);
elements.areaFilter.addEventListener("change", renderCollection);

function openPersonModal(person) {
  elements.modalImage.src = person.image;
  elements.modalImage.alt = `Retrato de ${person.name}`;

  elements.modalImage.onerror = () => {
    elements.modalImage.classList.add("image-unavailable");
    elements.modalImage.alt = "Imagem ainda não adicionada";
    elements.modalImage.removeAttribute("src");
  };

  document.getElementById("modal-name").textContent = person.name;

  document.getElementById("modal-meta").textContent =
    `${person.country} • ${person.area} • Nascimento: ${person.birth}`;

  document.getElementById("modal-contribution").textContent =
    person.contribution;

  const factsList = document.getElementById("modal-facts");

  factsList.innerHTML = "";

  person.facts.forEach(fact => {
    const item = document.createElement("li");

    item.textContent = fact;

    factsList.appendChild(item);
  });

  document.getElementById("modal-sources").innerHTML =
    `<ul class="source-list">${renderSourceLinks(person)}</ul>
     <p class="source-note">
       Links de busca para localizar as referências indicadas.
       Antes da entrega, abra a fonte efetivamente consultada e
       anote título, instituição e data de acesso.
     </p>`;

  document.getElementById("modal-discovered").textContent =
    discovered.includes(person.id)
      ? "✓ Você já descobriu esta personalidade no jogo."
      : "Você ainda não descobriu esta personalidade no jogo.";

  elements.modal.classList.remove("hidden");
}

function closeModal() {
  elements.modal.classList.add("hidden");
}

elements.modalClose.addEventListener("click", closeModal);

elements.modal.addEventListener("click", event => {
  if (event.target === elements.modal) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

elements.soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  elements.soundToggle.textContent =
    soundEnabled ? "♫ Som ligado" : "♫ Som desligado";

  elements.soundToggle.setAttribute(
    "aria-pressed",
    String(soundEnabled)
  );

  elements.soundToggle.title =
    soundEnabled ? "Desativar sons" : "Ativar sons";

  if (soundEnabled) {
    playTone("tap");
  }
});

populateNameSuggestions();
populateAreaFilter();
renderCollection();

// Créditos das imagens utilizadas no projeto

const imageCredits = [
  {
    name: "Machado de Assis",
    file: "Machado de Assis by Marc Ferrez - Original.jpg",
    author: "Marc Ferrez",
    license: "Domínio público",
    source: "Wikimedia Commons",
    search: "Machado de Assis by Marc Ferrez - Original"
  },
  {
    name: "Maria Firmina dos Reis",
    file: "Maria firmina (detailed).jpg",
    author: "Ramsessantos",
    license: "Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)",
    source: "Wikimedia Commons",
    search: "Maria firmina detailed"
  },
  {
    name: "Carolina Maria de Jesus",
    file: "Carolina Maria de Jesus, 1960 (cropped).png",
    author: "Autor desconhecido",
    license: "Domínio público",
    source: "Fundo documental Correio da Manhã / Wikimedia Commons",
    search: "Carolina Maria de Jesus 1960 cropped"
  },
  {
    name: "Abdias do Nascimento",
    file: "Abdias do Nascimento senador.jpg",
    author: "Senado Federal",
    license: "Creative Commons Zero (CC0)",
    source: "Wikimedia Commons",
    search: "Abdias do Nascimento senador"
  },
  {
    name: "Milton Santos",
    file: "Milton Santos (TV Brasil).jpg",
    author: "TV Brasil",
    license: "Creative Commons Attribution 3.0 Brasil (CC BY 3.0 BR)",
    source: "Acervo da TV Brasil / Wikimedia Commons",
    search: "Milton Santos TV Brasil"
  },
  {
    name: "Lélia Gonzalez",
    file: "Lélia Gonzalez by Cezar Loureiro.jpg",
    author: "Cezar Loureiro",
    license: "Domínio público",
    source: "Wikimedia Commons",
    search: "Lélia Gonzalez Cezar Loureiro"
  },
  {
    name: "Katherine Johnson",
    file: "Katherine Johnson at NASA, in 1966.jpg",
    author: "Adam Cuerden",
    license: "Domínio público",
    source: "NASA / Wikimedia Commons",
    search: "Katherine Johnson NASA 1966 Adam Cuerden"
  },
  {
    name: "Nelson Mandela",
    file: "Nelson Mandela-2008 horizontal crop.jpg",
    author: "ezMandela (Flickr)",
    license: "Creative Commons Attribution 2.0 (CC BY 2.0)",
    source: "Wikimedia Commons",
    search: "Nelson Mandela 2008 horizontal crop"
  },
  {
    name: "Rosa Parks",
    file: "Rosa Parks, November 1956 (cropped).jpg",
    author: "Autor desconhecido",
    license: "Domínio público",
    source: "Library of Congress / Wikimedia Commons",
    search: "Rosa Parks November 1956 cropped"
  },
  {
    name: "Martin Luther King Jr.",
    file: "Martin Luther King Jr. with medallion NYWTS.jpg",
    author: "Phil Stanziola / NYWT&S",
    license: "Domínio público",
    source: "Wikimedia Commons",
    search: "Martin Luther King Jr with medallion NYWTS"
  },
  {
    name: "Barack Obama",
    file: "Official portrait of Barack Obama.jpg",
    author: "Pete Souza",
    license: "Creative Commons Attribution 3.0 (CC BY 3.0)",
    source: "Wikimedia Commons",
    search: "Official portrait of Barack Obama"
  },
  {
    name: "Maya Angelou",
    file: "Retrato de Maya Angelou (c. 1974)",
    author: "Autor não identificado",
    license: "Domínio público (conforme registro consultado)",
    source: "Wikimedia Commons",
    search: "Maya Angelou portrait 1974"
  },
  {
    name: "Oprah Winfrey",
    file: "Oprah Winfrey 2016.jpg",
    author: "U.S. Embassy South Africa",
    license: "Domínio público",
    source: "Embaixada dos Estados Unidos na África do Sul / Wikimedia Commons",
    search: "Oprah Winfrey 2016"
  },
  {
    name: "Simone Biles",
    file: "Simone Biles National Team 2024.jpg",
    author: "Ocoudis",
    license: "Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)",
    source: "Wikimedia Commons",
    search: "Simone Biles National Team 2024"
  },
  {
    name: "Usain Bolt",
    file: "Usain Bolt Olympics cropped.jpg",
    author: "Richard Giles (fotografia original); MachoCarioca (recorte)",
    license: "Creative Commons Attribution-ShareAlike 2.0 (CC BY-SA 2.0)",
    source: "Wikimedia Commons",
    search: "Usain Bolt Olympics cropped"
  },
  {
    name: "Bob Marley",
    file: "Bob Marley in 1980.jpg",
    author: "Eddie Mallin",
    license: "Creative Commons Attribution 2.0 (CC BY 2.0)",
    source: "Wikimedia Commons",
    search: "Bob Marley in 1980"
  },
  {
    name: "Chimamanda Ngozi Adichie",
    file: "Chimamanda Ngozi Adichie (2015).png",
    author: "Librairie Mollat",
    license: "Creative Commons Attribution 3.0 (CC BY 3.0)",
    source: "Wikimedia Commons",
    search: "Chimamanda Ngozi Adichie 2015"
  },
  {
    name: "Wangari Maathai",
    file: "Wangari Maathai in 2001.jpg",
    author: "Kingkongphoto / celebrity-photos.com",
    license: "Creative Commons Attribution-ShareAlike 2.0 (CC BY-SA 2.0)",
    source: "Wikimedia Commons",
    search: "Wangari Maathai in 2001"
  },
  {
    name: "Wole Soyinka",
    file: "Wole Soyinka in 2018-8.jpg",
    author: "Frankie Fouganthin",
    license: "Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)",
    source: "Wikimedia Commons",
    search: "Wole Soyinka in 2018"
  },
  {
    name: "Desmond Tutu",
    file: "Desmond Tutu (47327456801) (cropped and adjusted).jpg",
    author: "John Mathew Smith / celebrity-photos.com",
    license: "Creative Commons Attribution-ShareAlike 2.0 (CC BY-SA 2.0)",
    source: "Wikimedia Commons",
    search: "Desmond Tutu 47327456801"
  }
];

function renderImageCredits() {
  const container = document.getElementById("image-credits-grid");

  if (!container) return;

  container.innerHTML = "";

  imageCredits.forEach(item => {
    const card = document.createElement("article");

    card.className = "image-credit-card";

    const searchUrl =
      "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=" +
      encodeURIComponent(item.search);

    card.innerHTML = `
      <h3>${escapeHTML(item.name)}</h3>

      <p>
        <strong>Arquivo original:</strong><br>
        ${escapeHTML(item.file)}
      </p>

      <p>
        <strong>Autor/fotógrafo:</strong><br>
        ${escapeHTML(item.author)}
      </p>

      <p>
        <strong>Licença:</strong><br>
        ${escapeHTML(item.license)}
      </p>

      <p>
        <strong>Fonte:</strong><br>
        ${escapeHTML(item.source)}
      </p>

      <a
        href="${searchUrl}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Localizar imagem no Wikimedia Commons ↗
      </a>
    `;

    container.appendChild(card);
  });
}
