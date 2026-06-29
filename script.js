// Estado do jogo
let currentGame = null;
let scores = {
    count: 0,
    recognize: 0,
    sum: 0
};

// Emojis para os jogos
const emojis = {
    animals: ['🐶', '🐱', '🐻', '🐰', '🐼', '🦁', '🐯', '🦊', '🐸', '🐷'],
    fruits: ['🍎', '🍌', '🍊', '🍇', '🍓', '🍉', '🍑', '🍒', '🥝', '🍍']
};

// Nomes dos emojis
const emojiNames = {
    '🐶': 'Cachorro',
    '🐱': 'Gato',
    '🐻': 'Urso',
    '🐰': 'Coelho',
    '🐼': 'Panda',
    '🦁': 'Leão',
    '🐯': 'Tigre',
    '🦊': 'Raposa',
    '🐸': 'Sapo',
    '🐷': 'Porco',
    '🍎': 'Maçã',
    '🍌': 'Banana',
    '🍊': 'Laranja',
    '🍇': 'Uva',
    '🍓': 'Morango',
    '🍉': 'Melancia',
    '🍑': 'Pêssego',
    '🍒': 'Cereja',
    '🥝': 'Kiwi',
    '🍍': 'Abacaxi'
};

// Nomes no plural
const emojiNamesPlural = {
    '🐶': 'Cachorros',
    '🐱': 'Gatos',
    '🐻': 'Ursos',
    '🐰': 'Coelhos',
    '🐼': 'Pandas',
    '🦁': 'Leões',
    '🐯': 'Tigres',
    '🦊': 'Raposas',
    '🐸': 'Sapos',
    '🐷': 'Porcos',
    '🍎': 'Maçãs',
    '🍌': 'Bananas',
    '🍊': 'Laranjas',
    '🍇': 'Uvas',
    '🍓': 'Morangos',
    '🍉': 'Melancias',
    '🍑': 'Pêssegos',
    '🍒': 'Cerejas',
    '🥝': 'Kiwis',
    '🍍': 'Abacaxis'
};

// Sons (usando Web Audio API)
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    if (type === 'correct') {
        oscillator.frequency.value = 523.25; // C5
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } else if (type === 'wrong') {
        oscillator.frequency.value = 200;
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } else if (type === 'click') {
        oscillator.frequency.value = 800;
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }
}

function showFeedback(isCorrect) {
    const feedback = document.getElementById('feedback');
    feedback.textContent = isCorrect ? '🎉' : '😅';
    feedback.classList.add('show');

    setTimeout(() => {
        feedback.classList.remove('show');
    }, 600);
}

function startGame(gameType) {
    playSound('click');
    currentGame = gameType;

    // Esconder menu
    document.getElementById('menu-screen').classList.remove('active');

    // Mostrar tela do jogo
    const screen = document.getElementById(`${gameType}-screen`);
    screen.classList.add('active');

    // Inicializar jogo específico
    if (gameType === 'count') {
        startCountGame();
    } else if (gameType === 'recognize') {
        startRecognizeGame();
    } else if (gameType === 'sum') {
        startSumGame();
    }
}

function backToMenu() {
    playSound('click');

    // Esconder todas as telas de jogo
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Mostrar menu
    document.getElementById('menu-screen').classList.add('active');
    currentGame = null;
}

// JOGO 1: CONTAR OBJETOS
function startCountGame() {
    const correctAnswer = Math.floor(Math.random() * 9) + 1; // 1 a 9
    const emojiType = Math.random() > 0.5 ? 'animals' : 'fruits';
    const emoji = emojis[emojiType][Math.floor(Math.random() * emojis[emojiType].length)];

    // Atualizar título dinamicamente
    const questionText = emojiType === 'animals' ? 'Conte os animais!' : 'Conte as frutas!';
    document.getElementById('count-question').textContent = questionText;

    // Mostrar nome do animal/fruta
    const objectName = emojiNames[emoji];
    document.getElementById('count-object-name').textContent = objectName;

    // Criar objetos
    const container = document.getElementById('objects-container');
    container.innerHTML = '';

    for (let i = 0; i < correctAnswer; i++) {
        const obj = document.createElement('div');
        obj.className = 'object';
        obj.textContent = emoji;
        obj.style.animationDelay = `${i * 0.1}s`;
        container.appendChild(obj);
    }

    // Criar opções de resposta
    createAnswers('count', correctAnswer, 1, 9);
}

// JOGO 2: RECONHECER NÚMEROS
function startRecognizeGame() {
    const correctAnswer = Math.floor(Math.random() * 9) + 1; // 1 a 9

    // Mostrar número grande
    document.getElementById('big-number').textContent = correctAnswer;

    // Escolher emoji aleatório
    const emojiType = Math.random() > 0.5 ? 'animals' : 'fruits';
    const emoji = emojis[emojiType][Math.floor(Math.random() * emojis[emojiType].length)];

    // Criar opções de resposta com objetos visuais
    createAnswers('recognize', correctAnswer, 1, 9, true, emoji);
}

// JOGO 3: SOMAS SIMPLES
function startSumGame() {
    // Gerar soma que resulte entre 2 e 9
    const correctAnswer = Math.floor(Math.random() * 8) + 2; // 2 a 9

    // Gerar num1 e num2 que somem correctAnswer
    const num1 = Math.floor(Math.random() * Math.min(correctAnswer - 1, 5)) + 1; // 1 a 5
    const num2 = correctAnswer - num1;

    const emojiType = Math.random() > 0.5 ? 'animals' : 'fruits';
    const emoji = emojis[emojiType][Math.floor(Math.random() * emojis[emojiType].length)];

    // Mostrar nome do animal/fruta (plural se for mais de 1)
    const totalObjects = correctAnswer;
    const objectName = totalObjects > 1 ? emojiNamesPlural[emoji] : emojiNames[emoji];
    document.getElementById('sum-object-name').textContent = objectName;

    // Criar visualização da soma
    const visualContainer = document.getElementById('sum-visual');
    visualContainer.innerHTML = '';

    // Primeiro grupo
    const group1 = document.createElement('div');
    group1.className = 'sum-group';
    for (let i = 0; i < num1; i++) {
        const item = document.createElement('div');
        item.className = 'sum-item';
        item.textContent = emoji;
        item.style.animationDelay = `${i * 0.1}s`;
        group1.appendChild(item);
    }
    visualContainer.appendChild(group1);

    // Operador +
    const operator = document.createElement('div');
    operator.className = 'sum-operator';
    operator.textContent = '+';
    visualContainer.appendChild(operator);

    // Segundo grupo
    const group2 = document.createElement('div');
    group2.className = 'sum-group';
    for (let i = 0; i < num2; i++) {
        const item = document.createElement('div');
        item.className = 'sum-item';
        item.textContent = emoji;
        item.style.animationDelay = `${(num1 + i) * 0.1}s`;
        group2.appendChild(item);
    }
    visualContainer.appendChild(group2);

    // Equação
    document.getElementById('sum-equation').textContent = `${num1} + ${num2} = ?`;

    // Criar opções de resposta
    createAnswers('sum', correctAnswer, 2, 9);
}

function createAnswers(gameType, correctAnswer, minRange, maxRange, showObjects = false, emoji = null) {
    const container = document.getElementById(`${gameType}-answers`);
    container.innerHTML = '';

    // Gerar opções (a resposta correta + 2 erradas)
    const answers = new Set([correctAnswer]);

    while (answers.size < 3) {
        const random = Math.floor(Math.random() * (maxRange - minRange + 1)) + minRange;
        if (random !== correctAnswer) {
            answers.add(random);
        }
    }

    // Embaralhar
    const shuffled = Array.from(answers).sort(() => Math.random() - 0.5);

    // Criar botões
    shuffled.forEach(answer => {
        const btn = document.createElement('button');
        btn.className = showObjects ? 'answer-btn answer-btn-objects' : 'answer-btn';

        if (showObjects && emoji) {
            // Criar objetos visuais dentro do botão
            btn.innerHTML = '';
            for (let i = 0; i < answer; i++) {
                const obj = document.createElement('span');
                obj.className = 'btn-object';
                obj.textContent = emoji;
                btn.appendChild(obj);
            }
        } else {
            // Mostrar número
            btn.textContent = answer;
        }

        btn.onclick = () => checkAnswer(gameType, answer, correctAnswer, btn);
        container.appendChild(btn);
    });
}

function checkAnswer(gameType, selectedAnswer, correctAnswer, button) {
    const isCorrect = selectedAnswer === correctAnswer;

    // Desabilitar todos os botões
    const buttons = document.querySelectorAll(`#${gameType}-answers .answer-btn`);
    buttons.forEach(btn => btn.disabled = true);

    // Animação no botão
    button.classList.add(isCorrect ? 'correct' : 'wrong');

    // Som e feedback
    playSound(isCorrect ? 'correct' : 'wrong');
    showFeedback(isCorrect);

    if (isCorrect) {
        // Atualizar pontuação
        scores[gameType]++;
        document.getElementById(`${gameType}-score`).textContent = scores[gameType];

        // Próxima pergunta após delay
        setTimeout(() => {
            if (gameType === 'count') {
                startCountGame();
            } else if (gameType === 'recognize') {
                startRecognizeGame();
            } else if (gameType === 'sum') {
                startSumGame();
            }
        }, 1500);
    } else {
        // Tentar novamente
        setTimeout(() => {
            buttons.forEach(btn => {
                btn.disabled = false;
                btn.classList.remove('wrong');
            });
        }, 1000);
    }
}

// Prevenir zoom no mobile
document.addEventListener('gesturestart', function(e) {
    e.preventDefault();
});

// Inicializar Audio Context no primeiro toque (necessário no mobile)
document.addEventListener('touchstart', function() {
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
}, { once: true });
