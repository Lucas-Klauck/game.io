// Variáveis globais
let noButtonAttempts = 0;
let yesButtonScale = 1;

// Elementos do DOM
const envelopeContainer = document.getElementById('envelope-container');
const envelope = document.getElementById('envelope');
const letterContainer = document.getElementById('letter-container');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const finalMessage = document.getElementById('final-message');
const buttonsContainer = document.querySelector('.buttons-container');
const heartsContainer = document.getElementById('hearts-container');

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Evento de clique no envelope
    envelope.addEventListener('click', openLetter);
    
    // Evento de clique no botão SIM
    yesBtn.addEventListener('click', acceptKiss);
    
    // Evento de hover no botão NÃO
    noBtn.addEventListener('mouseenter', runAwayFromMouse);
    
    // Garante que o botão NÃO esteja visível inicialmente
    setTimeout(() => {
        if (noBtn.style.position === 'fixed' && 
            (parseInt(noBtn.style.left) < 0 || parseInt(noBtn.style.top) < 0)) {
            // Reseta posição se estiver fora da tela
            noBtn.style.position = 'static';
            noBtn.style.left = 'auto';
            noBtn.style.top = 'auto';
        }
    }, 100);
});

/**
 * Abre a carta quando o envelope é clicado
 * Transição suave do estado inicial para a carta aberta
 */
function openLetter() {
    // Adiciona animação de saída ao envelope
    envelope.style.animation = 'fadeOut 0.5s ease-out';
    
    // Espera a animação terminar antes de mostrar a carta
    setTimeout(() => {
        envelopeContainer.classList.add('hidden');
        letterContainer.classList.remove('hidden');
    }, 500);
}

/**
 * Faz o botão NÃO fugir do mouse
 * Move o botão para uma posição aleatória na tela
 */
function runAwayFromMouse() {
    // Incrementa o contador de tentativas
    noButtonAttempts++;
    
    // Aumenta o tamanho do botão SIM gradualmente
    yesButtonScale += 0.2;
    yesBtn.style.transform = `scale(${yesButtonScale})`;
    
    // Pega a posição do botão SIM para evitar sobreposição
    const simRect = yesBtn.getBoundingClientRect();
    
    // Calcula posições aleatórias dentro da área visível
    const maxX = window.innerWidth - noBtn.offsetWidth - 40;
    const maxY = window.innerHeight - noBtn.offsetHeight - 40;
    const minX = 40;
    const minY = 40;
    
    let randomX, randomY;
    let attempts = 0;
    let foundSafePosition = false;
    
    // Tenta encontrar uma posição que não sobreponha o botão SIM
    while (!foundSafePosition && attempts < 20) {
        randomX = Math.random() * (maxX - minX) + minX;
        randomY = Math.random() * (maxY - minY) + minY;
        attempts++;
        
        // Verifica se não há sobreposição com margem de 50px
        const noOverlap = 
            randomX + noBtn.offsetWidth < simRect.left - 50 ||
            randomX > simRect.right + 50 ||
            randomY + noBtn.offsetHeight < simRect.top - 50 ||
            randomY > simRect.bottom + 50;
        
        if (noOverlap) {
            foundSafePosition = true;
        }
    }
    
    // Se não encontrar posição segura, usa uma posição padrão
    if (!foundSafePosition) {
        randomX = window.innerWidth - noBtn.offsetWidth - 100;
        randomY = 100;
    }
    
    // Aplica a nova posição com transição suave
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.transition = 'all 0.3s ease';
    noBtn.style.zIndex = '100';
    
    // Adiciona um efeito visual divertido
    noBtn.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
    
    // Remove a rotação após a transição
    setTimeout(() => {
        noBtn.style.transform = 'rotate(0deg)';
    }, 300);
}

/**
 * Aceita o beijo quando o botão SIM é clicado
 * Mostra a mensagem final e cria corações animados
 */
function acceptKiss() {
    // Esconde os botões com animação
    buttonsContainer.style.animation = 'fadeOut 0.5s ease-out';
    
    setTimeout(() => {
        buttonsContainer.classList.add('hidden');
        
        // Mostra a mensagem final com animação
        finalMessage.classList.remove('hidden');
        finalMessage.style.animation = 'bounce 1s ease-in-out infinite';
        
        // Cria efeito de corações animados
        createHeartRain();
    }, 500);
}

/**
 * Cria uma chuva de corações animados para celebrar
 * Efeito visual adicional para a mensagem final
 */
function createHeartRain() {
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝'];
    
    // Cria múltiplas ondas de corações
    for (let wave = 0; wave < 3; wave++) {
        setTimeout(() => {
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    const heart = document.createElement('div');
                    heart.className = 'heart';
                    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
                    
                    // Posição aleatória na parte inferior da tela
                    const randomX = Math.random() * window.innerWidth;
                    heart.style.left = `${randomX}px`;
                    heart.style.bottom = '0px';
                    
                    // Tamanho aleatório
                    const randomSize = Math.random() * 20 + 15;
                    heart.style.fontSize = `${randomSize}px`;
                    
                    // Duração aleatória da animação
                    const randomDuration = Math.random() * 2 + 2;
                    heart.style.animationDuration = `${randomDuration}s`;
                    
                    heartsContainer.appendChild(heart);
                    
                    // Remove o coração após a animação
                    setTimeout(() => {
                        heart.remove();
                    }, randomDuration * 1000);
                }, i * 150);
            }
        }, wave * 1000);
    }
}
