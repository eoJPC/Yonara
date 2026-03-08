// Elementos
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const closeBtn = document.getElementById('closeBtn');
const saveBtn = document.getElementById('saveBtn');
const customMessage = document.getElementById('customMessage');

// Abrir carta ao clicar no envelope
envelope.addEventListener('click', () => {
    letter.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Fechar carta
closeBtn.addEventListener('click', closeLetter);

// Fechar ao clicar fora da carta
letter.addEventListener('click', (e) => {
    if (e.target === letter) {
        closeLetter();
    }
});

// Função para fechar
function closeLetter() {
    letter.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Salvar mensagem personalizada
saveBtn.addEventListener('click', () => {
    const message = customMessage.value;
    
    if (message.trim() === '') {
        alert('Por favor, escreva sua mensagem! 💕');
        return;
    }

    // Salvar no localStorage
    localStorage.setItem('romanticMessage', message);
    localStorage.setItem('messageDate', new Date().toLocaleDateString('pt-BR'));

    // Feedback visual
    saveBtn.textContent = '✅ Mensagem Salva!';
    saveBtn.style.background = '#4caf50';
    
    setTimeout(() => {
        saveBtn.textContent = '💾 Salvar Minha Mensagem';
        saveBtn.style.background = '';
    }, 2000);
});

// Carregar mensagem salva ao abrir
window.addEventListener('load', () => {
    const savedMessage = localStorage.getItem('romanticMessage');
    const savedDate = localStorage.getItem('messageDate');
    
    if (savedMessage) {
        customMessage.value = savedMessage;
        customMessage.placeholder = `Última salva em: ${savedDate}`;
    }
});

// Fechar com ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && letter.classList.contains('active')) {
        closeLetter();
    }
});

// Efeito de frase ao hover
document.querySelectorAll('.phrase-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
    });
});

console.log('💕 Site criado com muito amor! 💕');