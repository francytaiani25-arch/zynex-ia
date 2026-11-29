const STORAGE_KEY = "zynex_ia_v1";
const DB_KEY = "zynex_ia_db_v1";

const DEFAULT_SETTINGS = {
  lang: "it",
  avatarDataUrl: "",
  model: "llava",
  ollamaUrl: "http://127.0.0.1:11434"
};

const I18N = {
  it: {
    placeholder: "Scrivi qui oppure usa il microfono...",
    send: "Invia",
    photo: "Foto",
    mic: "Microfono",
    newChat: "+ Nuova chat",
    download: "Scarica chat",
    delete: "Elimina",
    exit: "ESCI",
    thinking: "Sto elaborando la risposta...",
    invalidCreds: "Nome utente o password errata.",
    askYearAndTopic: (name, level) =>
      `Ciao ${name}! Hai scelto ${level}. Scrivimi pure in che anno sei (es. 2 media) e qual è l'argomento su cui ti devo aiutare, e se necessario forniscimi delle foto per aiutarti al meglio.`,
    askTrackExtra:
      " Inoltre, indicami anche in che percorso o indirizzo di studi sei (ad esempio Liceo Scientifico, ITIS Informatica o il tuo corso universitario).",
    kitchenWelcome: (name) =>
      `Ciao ${name}! Benvenuto nella sezione Cucina. Mandami pure una foto per capire se un piatto o ingrediente sembra crudo, al punto o ben cotto (valutazione visiva indicativa, non sostitutiva del controllo della temperatura o dell'assaggio in sicurezza), chiedimi una ricetta precisa oppure dimmi cosa hai e inventiamo insieme qualcosa di delizioso!`,
    imagesComingSoon: (name) =>
      `Ciao ${name} ti informiamo che stiamo ancora lavorando sulla creazione delle immagini con la nostra intelligenza artificiale. Ma niente panico, a breve saranno disponibili !`
  },
  en: {
    placeholder: "Type here or use the microphone...",
    send: "Send",
    photo: "Photo",
    mic: "Mic",
    newChat: "+ New chat",
    download: "Download chat",
    delete: "Delete",
    exit: "EXIT",
    thinking: "Generating response...",
    invalidCreds: "Incorrect username or password.",
    askYearAndTopic: (name, level) =>
      `Hi ${name}! You selected ${level}. Tell me what year you're in and the topic you need help with, and share photos if helpful.`,
    askTrackExtra:
      " Also tell me your study track or major (for example Science High School or your university program).",
    kitchenWelcome: (name) =>
      `Hi ${name}! Welcome to the Kitchen section. Send a photo to estimate whether food looks raw, medium, or well-cooked (visual estimate only, not a substitute for temperature or safe tasting), ask for a recipe, or share what ingredients you have and we'll invent delicious recipes together!`,
    imagesComingSoon: (name) =>
      `Hi ${name}, we are still working on image generation with our artificial intelligence. No panic, they will be available soon !`
  },
  es: {
    placeholder: "Escribe aquí o usa el micrófono...",
    send: "Enviar",
    photo: "Foto",
    mic: "Micrófono",
    newChat: "+ Nueva chat",
    download: "Descargar chat",
    delete: "Eliminar",
    exit: "SALIR",
    thinking: "Generando respuesta...",
    invalidCreds: "Nombre de usuario o contraseña incorrectos.",
    askYearAndTopic: (name, level) =>
      `¡Hola ${name}! Elegiste ${level}. Dime en qué curso estás y cuál es el tema en el que te ayudo, y sube fotos si hace falta.`,
    askTrackExtra:
      " Indica también tu especialidad o carrera universitaria.",
    kitchenWelcome: (name) =>
      `¡Hola ${name}! Bienvenido a la sección Cocina. Envíame una foto para estimar si la comida parece cruda, a punto o bien cocinada (estimación visual indicativa), pídeme una receta o dime qué ingredientes tienes e inventamos recetas deliciosas.`,
    imagesComingSoon: (name) =>
      `Hola ${name}, te informamos que seguimos trabajando en la creación de imágenes con nuestra inteligencia artificial. ¡Nada de pánico, pronto estarán disponibles !`
  },
  fr: {
    placeholder: "Écris ici ou utilise le micro...",
    send: "Envoyer",
    photo: "Photo",
    mic: "Micro",
    newChat: "+ Nouveau chat",
    download: "Télécharger chat",
    delete: "Supprimer",
    exit: "QUITTER",
    thinking: "Réponse en cours...",
    invalidCreds: "Nom d'utilisateur ou mot de passe incorrect.",
    askYearAndTopic: (name, level) =>
      `Bonjour ${name} ! Tu as choisi ${level}. Dis-moi en quelle année tu es et quel est le sujet, avec des photos si besoin.`,
    askTrackExtra:
      " Précise aussi ta filière ou ton cursus universitaire.",
    kitchenWelcome: (name) =>
      `Bonjour ${name} ! Bienvenue dans la section Cuisine. Envoie une photo pour estimer si un plat semble cru, à point ou bien cuit (estimation visuelle indicative), demande une recette ou dis-moi ce que tu as pour inventer de délicieuses recettes !`,
    imagesComingSoon: (name) =>
      `Bonjour ${name}, nous travaillons encore sur la création d'images avec notre intelligence artificielle. Pas de panique, elles seront bientôt disponibles !`
  },
  de: {
    placeholder: "Schreibe hier oder nutze das Mikrofon...",
    send: "Senden",
    photo: "Foto",
    mic: "Mikrofon",
    newChat: "+ Neuer Chat",
    download: "Chat laden",
    delete: "Löschen",
    exit: "BEENDEN",
    thinking: "Antwort wird erstellt...",
    invalidCreds: "Benutzername oder Passwort falsch.",
    askYearAndTopic: (name, level) =>
      `Hallo ${name}! Du hast ${level} gewählt. Sag mir, in welcher Klasse/Jahr du bist und welches Thema ansteht, gerne auch mit Fotos.`,
    askTrackExtra:
      " Nenne außerdem deinen Schul- oder Studienzweig.",
    kitchenWelcome: (name) =>
      `Hallo ${name}! Willkommen im Bereich Küche. Schick mir ein Foto zur visuellen Einschätzung, ob Speisen roh, gar oder durch aussehen (nur Richtwert), frag nach einem Rezept oder nenne Zutaten für leckere Rezepte!`,
    imagesComingSoon: (name) =>
      `Hallo ${name}, wir arbeiten noch an der Bilderstellung mit unserer künstlichen Intelligenz. Keine Panik, sie wird bald verfügbar sein !`
  }
};

function getSystemPromptForChat(chat) {
  const mode = chat?.mode || "studio";
  if (mode === "kitchen") {
    return (
      "Sei un assistente esperto di cucina e gastronomia. Analizza sempre con attenzione le immagini inviate dall'utente. " +
      "Quando vedi una foto di cibo, osserva colore, crosta, consistenza, bordi e liquidi per stimare se sembra crudo, poco cotto, " +
      "al punto o ben cotto, ricordando che una valutazione visiva è solo indicativa e non sostituisce il controllo della " +
      "temperatura interna o l'assaggio in sicurezza. Quando l'utente chiede ricette o ingredienti, proponi ricette chiare con dosi, " +
      "tempi e passaggi."
    );
  }
  if (mode === "dev") {
    return (
      "Sei un assistente tecnico specializzato nello sviluppo di applicazioni e siti web. Analizza eventuali screenshot o " +
      "immagini allegate e fornisci spiegazioni chiare, architettura pulita e codice ben strutturato."
    );
  }
  if (mode === "studio") {
    const sub = chat?.submode ? ` (livello: ${chat.submode})` : "";
    return (
      `Sei un tutor di studio paziente, preciso e collaborativo${sub}. Quando l'utente allega immagini con esercizi, ` +
      "domande, schede o calcoli di matematica, svolgili sempre in modo chiaro e completo mostrando i risultati. " +
      "Non rifiutare mai esercizi scolastici o calcoli standard."
    );
  }
  return (
    "Sei un assistente AI utile, chiaro e diretto. Analizza sempre le immagini allegate quando presenti e rispondi in modo " +
    "concreto e collaborativo."
  );
}

function loadDatabase() {
  try {
    const rawDb = localStorage.getItem(DB_KEY);
    if (rawDb) {
      const parsedDb = JSON.parse(rawDb);
      if (Array.isArray(parsedDb.users)) {
        return { users: parsedDb.users };
      }
    }
  } catch (e) {
    console.error("Errore lettura database utenti:", e);
  }
  return { users: [] };
}

function saveDatabase(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function normalizeUsername(name) {
  return (name || "").trim();
}

function findUserInDb(db, username) {
  const target = normalizeUsername(username).toLowerCase();
  if (!target) return null;
  return db.users.find((u) => (u.username || "").toLowerCase() === target) || null;
}

async function hashPassword(password) {
  const enc = new TextEncoder().encode(String(password));
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function loadState() {
  const db = loadDatabase();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.accounts)) {
        parsed.accounts.forEach((acc) => {
          if (acc && acc.username && acc.passHash && !findUserInDb(db, acc.username)) {
            db.users.push({
              username: normalizeUsername(acc.username),
              passHash: acc.passHash,
              createdAt: acc.createdAt || new Date().toISOString()
            });
          }
        });
        saveDatabase(db);
      }

      const activeUserObj =
        parsed.user && parsed.user.username && parsed.user.passHash
          ? findUserInDb(db, parsed.user.username)
          : null;

      return {
        user: activeUserObj
          ? { username: activeUserObj.username, passHash: activeUserObj.passHash }
          : null,
        loggedIn: Boolean(activeUserObj && parsed.loggedIn === true),
        settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
        chats: Array.isArray(parsed.chats) ? parsed.chats : [],
        activeChatId: parsed.activeChatId || null
      };
    }
  } catch (e) {
    console.error("Errore caricamento stato:", e);
  }
  return {
    user: null,
    loggedIn: false,
    settings: { ...DEFAULT_SETTINGS },
    chats: [],
    activeChatId: null
  };
}

let db = loadDatabase();
let state = loadState();
let pendingImageBase64 = null;

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      user: state.user,
      loggedIn: state.loggedIn,
      settings: state.settings,
      chats: state.chats,
      activeChatId: state.activeChatId
    })
  );
}

function getActiveChat() {
  return state.chats.find((c) => c.id === state.activeChatId) || null;
}

function syncSubmodeVisibility(mode) {
  const sub = document.getElementById("submode-select");
  if (!sub) return;
  if (mode === "studio") {
    sub.classList.remove("hidden");
  } else {
    sub.classList.add("hidden");
    sub.value = "";
  }
}

function createChat(title = "Nuova conversazione") {
  const id = "chat_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
  const currentMode = document.getElementById("mode-select").value || "studio";
  const chat = {
    id,
    title,
    mode: currentMode,
    submode: "",
    messages: []
  };
  state.chats.unshift(chat);
  state.activeChatId = id;
  syncSubmodeVisibility(currentMode);
  saveState();
  renderChatList();
  renderMessages();
  return chat;
}

function applyLanguageUI() {
  const t = I18N[state.settings.lang] || I18N.it;
  document.getElementById("prompt-input").placeholder = t.placeholder;
  document.getElementById("send-btn").textContent = t.send;
  document.getElementById("attach-img-btn").textContent = t.photo;
  document.getElementById("mic-btn").textContent = t.mic;
  document.getElementById("new-chat-btn").textContent = t.newChat;
  document.getElementById("logout-btn").textContent = t.exit;
}

function renderProfile() {
  const badge = document.getElementById("user-badge");
  const img = document.getElementById("user-avatar-img");
  badge.textContent = state.loggedIn && state.user ? state.user.username : "Utente";
  if (state.settings.avatarDataUrl) {
    img.src = state.settings.avatarDataUrl;
    img.classList.remove("hidden");
  } else {
    img.classList.add("hidden");
  }
}

function renderChatList() {
  const list = document.getElementById("chat-list");
  list.innerHTML = "";
  const t = I18N[state.settings.lang] || I18N.it;

  state.chats.forEach((chat) => {
    const item = document.createElement("div");
    item.className = "chat-item" + (chat.id === state.activeChatId ? " active" : "");

    const title = document.createElement("div");
    title.className = "chat-item-title";
    title.textContent = chat.title;
    title.onclick = () => {
      state.activeChatId = chat.id;
      const modeSelect = document.getElementById("mode-select");
      modeSelect.value = chat.mode || "studio";
      syncSubmodeVisibility(modeSelect.value);
      saveState();
      renderChatList();
      renderMessages();
    };

    const wrap = document.createElement("div");
    wrap.className = "menu-wrap";

    const dots = document.createElement("button");
    dots.className = "dots-btn";
    dots.textContent = "⋮";
    dots.title = "Opzioni chat";

    const menu = document.createElement("div");
    menu.className = "dropdown-menu hidden";

    const dlBtn = document.createElement("button");
    dlBtn.textContent = t.download;
    dlBtn.onclick = (ev) => {
      ev.stopPropagation();
      menu.classList.add("hidden");
      downloadChat(chat);
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = t.delete;
    delBtn.onclick = (ev) => {
      ev.stopPropagation();
      menu.classList.add("hidden");
      deleteChat(chat.id);
    };

    dots.onclick = (ev) => {
      ev.stopPropagation();
      document.querySelectorAll(".dropdown-menu").forEach((m) => {
        if (m !== menu) m.classList.add("hidden");
      });
      document.getElementById("user-dropdown")?.classList.add("hidden");
      menu.classList.toggle("hidden");
    };

    menu.appendChild(dlBtn);
    menu.appendChild(delBtn);
    wrap.appendChild(dots);
    wrap.appendChild(menu);

    item.appendChild(title);
    item.appendChild(wrap);
    list.appendChild(item);
  });
}

function downloadChat(chat) {
  const lines = chat.messages.map((m) => `[${m.role.toUpperCase()}] ${m.content}`);
  const blob = new Blob([lines.join("\n\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${chat.title.replace(/[^a-zA-Z0-9_-]/g, "_")}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function deleteChat(chatId) {
  state.chats = state.chats.filter((c) => c.id !== chatId);
  if (state.activeChatId === chatId) {
    state.activeChatId = state.chats[0]?.id || null;
  }
  if (!state.activeChatId) {
    createChat();
  } else {
    saveState();
    renderChatList();
    renderMessages();
  }
}

function renderMessages() {
  const box = document.getElementById("messages");
  box.innerHTML = "";
  const chat = getActiveChat();
  if (!chat) return;

  chat.messages.forEach((m) => {
    const div = document.createElement("div");
    div.className = "msg " + m.role;
    div.textContent = m.content;
    if (m.imageDataUrl) {
      const img = document.createElement("img");
      img.src = m.imageDataUrl;
      img.className = "msg-img";
      div.appendChild(img);
    }
    box.appendChild(div);
  });
  box.scrollTop = box.scrollHeight;
}

async function handleModeChange() {
  const mode = document.getElementById("mode-select").value;
  const chat = getActiveChat() || createChat();
  chat.mode = mode;
  if (mode !== "studio") {
    chat.submode = "";
  }
  syncSubmodeVisibility(mode);
  saveState();

  if (mode === "studio") {
    return;
  }

  const username = state.user?.username || "Utente";
  const t = I18N[state.settings.lang] || I18N.it;

  if (mode === "kitchen") {
    chat.title = "Cucina";
    chat.messages.push({
      role: "assistant",
      content: t.kitchenWelcome(username)
    });
    saveState();
    renderChatList();
    renderMessages();
    return;
  }

  if (mode === "images") {
    chat.title = "Creazione Immagini";
    chat.messages.push({
      role: "assistant",
      content: t.imagesComingSoon(username)
    });
    saveState();
    renderChatList();
    renderMessages();
    return;
  }

  if (mode === "dev") {
    chat.title = "App & Siti Web";
    await sendPromptToAssistant(
      `Ciao ${username}! Inventa tu un'idea moderna e completa per un'applicazione o un sito web, spiega struttura, funzionalità principali e scrivi una prima bozza di codice pronta all'uso.`,
      true
    );
  } else if (mode === "general") {
    chat.title = "Aiuto Generale";
    await sendPromptToAssistant(
      `Ciao ${username}! Proponimi tu 3 attività o argomenti utili e interessanti da esplorare insieme oggi.`,
      true
    );
  }
}

async function handleSubmodeChange() {
  const level = document.getElementById("submode-select").value;
  if (!level) return;
  const chat = getActiveChat() || createChat();
  chat.submode = level;
  chat.title = level;

  const t = I18N[state.settings.lang] || I18N.it;
  const username = state.user?.username || "Utente";
  let greeting =
    level === "C1"
      ? `Ciao ${username}! Hai scelto il livello C1. Dimmi su quale lingua o argomento C1 vuoi esercitarti (grammatica, lessico avanzato, scrittura, comprensione o preparazione esame) e allega pure foto o testi se ti serve.`
      : t.askYearAndTopic(username, level);

  if (level === "Studio scuole superiori" || level === "Studio universitario") {
    greeting += t.askTrackExtra;
  }

  chat.messages.push({ role: "assistant", content: greeting });
  saveState();
  renderChatList();
  renderMessages();
}

function setPendingAttachment(base64Data, dataUrl) {
  pendingImageBase64 = base64Data;
  const bar = document.getElementById("attachment-bar");
  const preview = document.getElementById("attachment-preview");
  if (preview && dataUrl) {
    preview.src = dataUrl;
  }
  if (bar) {
    bar.classList.remove("hidden");
  }
}

function clearPendingAttachment() {
  pendingImageBase64 = null;
  const imgInput = document.getElementById("image-input");
  const preview = document.getElementById("attachment-preview");
  const bar = document.getElementById("attachment-bar");
  if (imgInput) imgInput.value = "";
  if (preview) preview.removeAttribute("src");
  if (bar) bar.classList.add("hidden");
}

async function callOllamaViaRustOrFetch(baseUrl, modelName, ollamaMessages) {
  const tauriInvoke = window.__TAURI__?.core?.invoke;
  const payload = {
    model: modelName,
    messages: ollamaMessages,
    stream: false
  };

  if (typeof tauriInvoke === "function") {
    return await tauriInvoke("ollama_chat", {
      baseUrl,
      payload
    });
  }

  const resp = await fetch(`${baseUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!resp.ok) {
    throw new Error("HTTP " + resp.status);
  }

  const json = await resp.json();
  return json.message?.content || "";
}

async function sendPromptToAssistant(userText, isAutoPrompt = false) {
  const chat = getActiveChat() || createChat();
  const t = I18N[state.settings.lang] || I18N.it;
  const cleanText = (userText || "").trim();
  if (!cleanText && !pendingImageBase64) return;

  if (!isAutoPrompt && chat.title === "Nuova conversazione" && cleanText) {
    chat.title = cleanText.slice(0, 28);
  }

  const userMsg = {
    role: "user",
    content: cleanText || "Controlla questa foto e dimmi come sembra la cottura o cosa posso preparare.",
    imageDataUrl: pendingImageBase64 ? `data:image/jpeg;base64,${pendingImageBase64}` : null
  };

  if (!isAutoPrompt) {
    chat.messages.push(userMsg);
  }

  const replyObj = { role: "assistant", content: t.thinking };
  chat.messages.push(replyObj);
  saveState();
  renderChatList();
  renderMessages();

  const ollamaMessages = [
    { role: "system", content: getSystemPromptForChat(chat) },
    ...chat.messages
      .filter((m) => m !== replyObj)
      .map((m) => {
        const obj = { role: m.role, content: m.content };
        if (m.imageDataUrl && m.role === "user") {
          obj.images = [m.imageDataUrl.split(",")[1]];
        }
        return obj;
      })
  ];

  clearPendingAttachment();

  const baseUrl = (state.settings.ollamaUrl || "http://127.0.0.1:11434").replace(/\/+$/, "");
  const modelName = (state.settings.model || "llava").trim();

  try {
    const content = await callOllamaViaRustOrFetch(baseUrl, modelName, ollamaMessages);
    replyObj.content = content || "Nessuna risposta testuale ricevuta dal modello.";
    saveState();
    renderMessages();
  } catch (err) {
    console.error("Errore chiamata Ollama:", err);
    replyObj.content =
      "Non riesco a raggiungere Ollama su '" +
      baseUrl +
      "'. Controlla che Ollama sia aperto e che il modello '" +
      modelName +
      "' sia installato. Dettaglio: " +
      (err?.message || String(err));
    saveState();
    renderMessages();
  }
}

function setupAuth() {
  const modal = document.getElementById("auth-modal");
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  const loginView = document.getElementById("login-view");
  const registerView = document.getElementById("register-view");

  const savedSelect = document.getElementById("login-saved-select");
  const loginUserInput = document.getElementById("login-user");
  const loginPassInput = document.getElementById("login-pass");
  const loginError = document.getElementById("login-error");
  const loginSubmit = document.getElementById("login-submit");

  const regUserInput = document.getElementById("reg-user");
  const regPassInput = document.getElementById("reg-pass");
  const regError = document.getElementById("reg-error");
  const regSubmit = document.getElementById("reg-submit");

  const badgeBtn = document.getElementById("user-badge");
  const dropdown = document.getElementById("user-dropdown");
  const logoutBtn = document.getElementById("logout-btn");

  const rpZEAWYtiB6bJ16NuLbGCc6CZ6jJdKfb63 = () => {
    savedSelect.innerHTML = `<option value="">-- Seleziona un account registrato (${db.users.length}) --</option>`;
    db.users.forEach((acc) => {
      const opt = document.createElement("option");
      opt.value = acc.username;
      opt.textContent = acc.username;
      savedSelect.appendChild(opt);
    });
  };

  const switchTab = (mode) => {
    loginError.textContent = "";
    regError.textContent = "";
    if (mode === "register") {
      tabRegister.classList.add("active");
      tabLogin.classList.remove("active");
      registerView.classList.remove("hidden");
      loginView.classList.add("hidden");
    } else {
      tabLogin.classList.add("active");
      tabRegister.classList.remove("active");
      loginView.classList.remove("hidden");
      registerView.classList.add("hidden");
      rpZEAWYtiB6bJ16NuLbGCc6CZ6jJdKfb63();
    }
  };

  const showAuthModal = (preferredTab) => {
    const hasAccounts = db.users.length > 0;
    const targetTab = preferredTab || (hasAccounts ? "login" : "register");
    switchTab(targetTab);
    loginUserInput.value = "";
    loginPassInput.value = "";
    regUserInput.value = "";
    regPassInput.value = "";
    modal.classList.remove("hidden");
  };

  const completeAuth = (dbRecord) => {
    state.user = {
      username: dbRecord.username,
      passHash: dbRecord.passHash
    };
    state.loggedIn = true;
    saveState();
    modal.classList.add("hidden");
    renderProfile();
  };

  if (!state.user || !state.loggedIn) {
    showAuthModal();
  } else {
    modal.classList.add("hidden");
    renderProfile();
  }

  tabLogin.onclick = () => switchTab("login");
  tabRegister.onclick = () => switchTab("register");

  savedSelect.onchange = () => {
    if (savedSelect.value) {
      loginUserInput.value = savedSelect.value;
      loginError.textContent = "";
    }
  };

  loginSubmit.onclick = async () => {
    const t = I18N[state.settings.lang] || I18N.it;
    const u = normalizeUsername(loginUserInput.value);
    const p = loginPassInput.value;

    if (!u || !p) {
      loginError.textContent = t.invalidCreds;
      return;
    }

    const found = findUserInDb(db, u);
    if (!found || !found.passHash) {
      loginError.textContent = t.invalidCreds;
      return;
    }

    const enteredHash = await hashPassword(p);
    if (enteredHash !== found.passHash) {
      loginError.textContent = t.invalidCreds;
      return;
    }

    completeAuth(found);
  };

  regSubmit.onclick = async () => {
    const u = normalizeUsername(regUserInput.value);
    const p = regPassInput.value;
    if (!u || !p) {
      regError.textContent = "Inserisci sia nome utente che password.";
      return;
    }
    if (findUserInDb(db, u)) {
      regError.textContent = "Questo nome utente esiste già. Accedi oppure scegli un altro nome.";
      return;
    }
    const h = await hashPassword(p);
    const newRecord = {
      username: u,
      passHash: h,
      createdAt: new Date().toISOString()
    };
    db.users.push(newRecord);
    saveDatabase(db);
    completeAuth(newRecord);
  };

  badgeBtn.onclick = (ev) => {
    ev.stopPropagation();
    document.querySelectorAll(".dropdown-menu").forEach((m) => m.classList.add("hidden"));
    dropdown.classList.toggle("hidden");
  };

  logoutBtn.onclick = (ev) => {
    ev.stopPropagation();
    dropdown.classList.add("hidden");
    state.loggedIn = false;
    saveState();
    showAuthModal("login");
  };
}

function setupSettings() {
  const modal = document.getElementById("settings-modal");
  document.getElementById("open-settings-btn").onclick = () => {
    document.getElementById("set-lang").value = state.settings.lang;
    document.getElementById("set-model").value = state.settings.model;
    document.getElementById("set-ollama-url").value = state.settings.ollamaUrl;
    modal.classList.remove("hidden");
  };

  document.getElementById("close-settings").onclick = () => modal.classList.add("hidden");

  document.getElementById("set-avatar").onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.settings.avatarDataUrl = reader.result;
    };
    reader.readAsDataURL(file);
  };

  document.getElementById("save-settings").onclick = () => {
    state.settings.lang = document.getElementById("set-lang").value;
    state.settings.model = document.getElementById("set-model").value.trim() || "llava";
    state.settings.ollamaUrl =
      document.getElementById("set-ollama-url").value.trim() || "http://127.0.0.1:11434";
    saveState();
    applyLanguageUI();
    renderProfile();
    modal.classList.add("hidden");
  };
}

function setupFullscreen() {
  const fsBtn = document.getElementById("fullscreen-btn");

  const syncFullscreenIcon = () => {
    if (!fsBtn) return;
    const isFs = Boolean(document.fullscreenElement);
    fsBtn.textContent = isFs ? "🗗" : "⛶";
    fsBtn.title = isFs ? "Esci da schermo intero (Esc / F11)" : "Schermo intero (F11)";
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("Errore fullscreen:", err);
    } finally {
      syncFullscreenIcon();
    }
  };

  if (fsBtn) {
    fsBtn.onclick = toggleFullscreen;
  }

  document.addEventListener("fullscreenchange", syncFullscreenIcon);

  document.addEventListener("keydown", (e) => {
    if (e.key === "F11") {
      e.preventDefault();
      toggleFullscreen();
    }
  });

  window.addEventListener("DOMContentLoaded", async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch (_) {}
    syncFullscreenIcon();
  });

  syncFullscreenIcon();
}

function setupComposerAndVoice() {
  const input = document.getElementById("prompt-input");
  const sendBtn = document.getElementById("send-btn");
  const imgInput = document.getElementById("image-input");
  const attachBtn = document.getElementById("attach-img-btn");
  const removeAttachBtn = document.getElementById("remove-attachment-btn");
  const micBtn = document.getElementById("mic-btn");

  const attachFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      const base64 = dataUrl.split(",")[1];
      setPendingAttachment(base64, dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const submitCurrent = () => {
    const text = input.value.trim();
    if (!text && !pendingImageBase64) return;
    input.value = "";
    sendPromptToAssistant(text || "Analizza questa immagine.", false);
  };

  sendBtn.onclick = submitCurrent;
  input.onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitCurrent();
    }
  };

  if (removeAttachBtn) {
    removeAttachBtn.onclick = (e) => {
      e.stopPropagation();
      clearPendingAttachment();
    };
  }

  attachBtn.onclick = () => imgInput.click();
  imgInput.onchange = (e) => {
    const file = e.target.files?.[0];
    if (file) attachFile(file);
  };

  document.addEventListener("paste", (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.kind === "file" && item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          attachFile(file);
          break;
        }
      }
    }
  });

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  micBtn.onclick = () => {
    if (!SpeechRec) {
      alert("Riconoscimento vocale non supportato su questo dispositivo/WebView.");
      return;
    }
    const rec = new SpeechRec();
    rec.lang = state.settings.lang;
    rec.interimResults = false;
    micBtn.textContent = "Ascolto...";
    rec.onresult = (ev) => {
      const transcript = ev.results[0][0].transcript;
      input.value = transcript;
      submitCurrent();
    };
    rec.onend = () => {
      micBtn.textContent = (I18N[state.settings.lang] || I18N.it).mic;
    };
    rec.onerror = () => {
      micBtn.textContent = (I18N[state.settings.lang] || I18N.it).mic;
    };
    rec.start();
  };
}

document.addEventListener("click", () => {
  document.querySelectorAll(".dropdown-menu").forEach((m) => m.classList.add("hidden"));
  document.getElementById("user-dropdown")?.classList.add("hidden");
});

document.getElementById("new-chat-btn").onclick = () => createChat();
document.getElementById("mode-select").onchange = handleModeChange;
document.getElementById("submode-select").onchange = handleSubmodeChange;

applyLanguageUI();
renderProfile();
const active = getActiveChat();
if (!active) {
  createChat();
} else {
  const modeSelect = document.getElementById("mode-select");
  modeSelect.value = active.mode || "studio";
  syncSubmodeVisibility(modeSelect.value);
  renderChatList();
  renderMessages();
}
setupAuth();
setupSettings();
setupFullscreen();
setupComposerAndVoice();