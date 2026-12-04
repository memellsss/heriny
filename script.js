function setupNavigation() {
    const navbar = document.querySelector('.navbar');
    const toggle = navbar.querySelector('.menu-toggle');
    const links = navbar.querySelector('.nav-links');

    const setMenuOpen = (isOpen) => toggle.setAttribute('aria-expanded', String(isOpen));

    toggle.addEventListener('click', () => setMenuOpen(toggle.getAttribute('aria-expanded') === 'false'));
    links.addEventListener('click', (event) => {
        if (event.target.closest('a')) setMenuOpen(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false);
            if (toggle.getClientRects().length) toggle.focus();
        }
    });

    navbar.dataset.menuReady = '';
    toggle.hidden = false;
}

function setupCarousel() {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-button.next');
    const prevButton = document.querySelector('.carousel-button.prev');

    let currentSlideIndex = 0;

    const moveToSlide = (targetIndex) => {
        track.style.transform = `translateX(-${targetIndex * 100}%)`;
        currentSlideIndex = targetIndex;
        slides.forEach((slide, index) => slide.setAttribute('aria-hidden', String(index !== currentSlideIndex)));
    };

    nextButton.addEventListener('click', () => {
        const nextIndex = (currentSlideIndex + 1) % slides.length;
        moveToSlide(nextIndex);
    });

    prevButton.addEventListener('click', () => {
        const prevIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
        moveToSlide(prevIndex);
    });
    moveToSlide(0);
}

const chatTopics = [
    {
        keywords: /\b(shrek|shreak|sherek|ogro|pantano)\b/,
        text: 'Shrek (2001) — Um ogro que só quer sossego vê seu pântano virar abrigo para criaturas de contos de fadas expulsas por Lorde Farquaad. Para recuperar sua casa, ele aceita resgatar a princesa Fiona com a ajuda de um Burro falante. Na viagem de volta, Shrek descobre que Fiona guarda um segredo e que nem todo conto de fadas precisa seguir o roteiro.\n\nO Shrek mandou um oi lá do pântano! Você achou o easter egg do projeto. 🧅',
    },
    {
        keywords: /\b(peso|pesa|pesagem|massa)\b/,
        text: 'O robô pesa 3 kg.',
    },
    {
        keywords: /\b(dimensao|dimensoes|tamanho|medida|medidas|altura|largura|comprimento)\b/,
        text: 'As dimensões do robô não estão documentadas no site. Você pode conferir o tamanho relativo nas fotos e nos vídeos.',
        link: ['#Images', 'Abrir a galeria'],
    },
    {
        keywords: /\b(equipe|grupo|integrantes?|membros?|melany|hector|eric|contato)\b/,
        text: 'O grupo é formado por Melany Ayala, Hector Coelho e Eric Hirano, da turma de Sistemas de Informação.',
        link: ['#Grupo', 'Conhecer a equipe'],
    },
    {
        keywords: /\b(video|videos|youtube|apresentacao|filmagem)\b/,
        text: 'A seção Apresentação reúne dois vídeos do projeto: o robô em movimento e o registro da construção.',
        link: ['#Apresentacao', 'Ver os vídeos'],
    },
    {
        keywords: /\b(foto|fotos|galeria|imagem|imagens)\b/,
        text: 'A galeria mostra o robô de frente, de trás e pelos dois lados. Use as setas para trocar de foto.',
        link: ['#Images', 'Abrir a galeria'],
    },
    {
        keywords: /\b(hardware|placa|placas|componentes|eletronica|arduino|sistema)\b/,
        text: 'A seção Hardware mostra a placa controladora e o módulo de controle dos motores usados no projeto.',
        link: ['#Hardware', 'Ver o hardware'],
    },
    {
        keywords: /\b(arma|armas|armamento|ataque|prova|competicao|arena|balao|baloes|defesa|carcaca)\b/,
        text: 'Na competição acadêmica de robótica, o desafio do protótipo era estourar o balão do robô adversário e preservar o próprio balão.',
        link: ['#Sistema', 'Ver o sistema do robô'],
    },
    {
        keywords: /\b(heriny|jeff?ersson|robo|robotica|projeto|historia|fiap|robocop|robocup)\b/,
        text: 'Heriny é o site do Jefersson Ayala, um robô acadêmico que reuniu mecânica, eletrônica e programação para uma competição entre robôs.',
        link: ['#Historia', 'Ler a história'],
    },
];

function setupChat() {
    const launcher = document.querySelector('.chat-launcher');
    const panel = document.querySelector('.chat-panel');
    const title = panel.querySelector('h2');
    const closeButton = panel.querySelector('.chat-close');
    const log = panel.querySelector('.chat-log');
    const form = panel.querySelector('.chat-form');
    const input = form.querySelector('input');
    const prompts = panel.querySelector('.chat-prompts');

    function openChat() {
        if (!panel.open) panel.show();
        launcher.setAttribute('aria-expanded', 'true');
        title.focus({ preventScroll: true });
    }

    function closeChat(restoreFocus = true) {
        launcher.setAttribute('aria-expanded', 'false');
        panel.close();
        if (restoreFocus) launcher.focus();
    }

    function addMessage(speaker, text, link) {
        const message = document.createElement('p');
        const name = document.createElement('strong');
        message.className = 'chat-message';
        message.classList.toggle('chat-message-user', speaker === 'Você');
        name.textContent = `${speaker}: `;
        message.append(name, text);

        if (link) {
            const [href, label] = link;
            const anchor = document.createElement('a');
            anchor.href = href;
            anchor.textContent = label;
            message.append(' ', anchor);
        }

        log.append(message);
        return message;
    }

    function ask(question) {
        const text = question.trim();
        if (!text) return;

        const query = text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
        const answer = chatTopics.find((topic) => topic.keywords.test(query));
        addMessage('Você', text);
        const reply = addMessage(
            'Heriny',
            answer?.text ?? 'Ainda não tenho uma resposta para essa pergunta. Tente uma das sugestões ou pergunte sobre hardware, fotos ou a equipe.',
            answer?.link,
        );
        log.scrollTop = reply.offsetTop;
    }

    launcher.addEventListener('click', openChat);
    closeButton.addEventListener('click', () => closeChat());
    panel.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            closeChat();
        }
    });
    log.addEventListener('click', (event) => {
        if (event.target.closest('a')) closeChat(false);
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        ask(input.value);
        input.value = '';
        input.focus();
    });

    prompts.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (button) ask(button.textContent);
    });

    launcher.hidden = false;
    if (window.location.hash === '#Chat') openChat();
}

setupNavigation();
setupCarousel();
setupChat();
