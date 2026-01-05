/**
 * THE LOVE GAZETTE - Script de Interatividade
 * Edição Especial: Renato & Ester
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ATUALIZAÇÃO AUTOMÁTICA DA DATA EDITORIAL
    // Garante que o jornal sempre mostre a data correta no formato clássico
    const updateEditorialDate = () => {
        const dateElement = document.querySelector('.masthead-details span:nth-child(2)');
        if (dateElement) {
            const now = new Date();
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            };
            const formattedDate = now.toLocaleDateString('pt-BR', options).toUpperCase();
            dateElement.textContent = `TERESINA, ${formattedDate}`;
        }
    };

    // 2. EFEITO DE REVELAÇÃO DE FOTOS (COLORIR AO CLICAR)
    // Simula a ideia de que o amor traz cor ao mundo p&b do jornal
    const setupPhotoInteractions = () => {
        const newsImages = document.querySelectorAll('.news-img');
        
        newsImages.forEach(img => {
            img.style.cursor = 'pointer';
            img.title = 'Clique para ver as cores deste amor';
            
            img.addEventListener('click', function() {
                if (this.style.filter === 'none') {
                    this.style.filter = 'grayscale(100%) contrast(1.1)';
                } else {
                    this.style.filter = 'none';
                    this.style.transition = 'filter 1.5s ease-in-out';
                    
                    // Pequeno "flash" de luz ao revelar a cor
                    this.style.opacity = '0.8';
                    setTimeout(() => this.style.opacity = '1', 150);
                }
            });
        });
    };

    // 3. GERADOR DE CITAÇÕES ALEATÓRIAS (HIDDEN GEMS)
    // Adiciona frases extras que aparecem no console ou em áreas específicas
    const quotes = [
        "Ares Hidalgo uma vez disse: 'Onde quer que você vá, eu irei'.",
        "Lara Jean sabia: 'Se eu te amo, eu te amo'.",
        "Dustin (Stranger Things): 'Ela é nossa amiga e ela é louca!'.",
        "Nick Leister: 'Não existem regras quando se trata de você'.",
        "Kat Stratford: 'Mas eu não odeio, nem um pouco, nem mesmo um tiquinho'."
    ];

    const showRandomQuote = () => {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        console.log(`%c EDIÇÃO EXTRA: ${randomQuote}`, 'color: #8b0000; font-weight: bold; font-family: serif;');
    };

    // 4. EFEITO DE "RUÍDO" DE PAPEL ANTIGO
    // Cria pequenas partículas que simulam poeira em jornais velhos
    const createPaperGrain = () => {
        const newspaper = document.querySelector('.newspaper');
        const grainContainer = document.createElement('div');
        
        grainContainer.style.position = 'absolute';
        grainContainer.style.top = '0';
        grainContainer.style.left = '0';
        grainContainer.style.width = '100%';
        grainContainer.style.height = '100%';
        grainContainer.style.pointerEvents = 'none';
        grainContainer.style.opacity = '0.05';
        grainContainer.style.zIndex = '10';
        grainContainer.style.background = 'url("https://www.transparenttextures.com/patterns/stardust.png")';
        
        if (newspaper) {
            newspaper.appendChild(grainContainer);
        }
    };

    // 5. SISTEMA DE "CURTIR" NOS CLASSIFICADOS
    // Interação simples para o usuário marcar o que mais gostou
    const setupClassifiedsInteraction = () => {
        const items = document.querySelectorAll('.classifieds .item');
        items.forEach(item => {
            item.addEventListener('dblclick', function() {
                this.style.backgroundColor = '#fff0f0';
                this.innerHTML += ' ❤️';
                this.style.transition = 'background 0.3s';
            });
        });
    };

    // INICIALIZAÇÃO DE TODAS AS FUNÇÕES
    updateEditorialDate();
    setupPhotoInteractions();
    createPaperGrain();
    setupClassifiedsInteraction();
    showRandomQuote();

    // Mensagem de boas vindas ao namorado no console
    setTimeout(() => {
        alert("Extra! Extra! Renato e Ester: O amor que parou o mundo. Role para baixo para ler a matéria completa.");
    }, 1000);

});