// ==========================================
// 1. GESTÃO DE DADOS (CONTEÚDO DINÂMICO)
// ==========================================

// Dados para a seção de Soluções (Cards)
const solucoesDados = [
    {
        titulo: "Mapeamento Multiespectral",
        descricao: "Identifique falhas no plantio, estresse hídrico e infestações antes que se espalhem pela lavoura."
    },
    {
        titulo: "Pulverização de Precisão",
        descricao: "Aplicação automatizada de insumos diretamente no alvo, reduzindo o desperdício em até 40%."
    },
    {
        titulo: "Contagem de Gado e Ativos",
        descricao: "Monitore o rebanho e controle perímetros de segurança de forma rápida e remota."
    }
];

// Dados para a seção de Benefícios (Carrossel)
const beneficiosDados = [
    { texto: "🚀 Economia de até 30% em água e defensivos agrícolas." },
    { texto: "📈 Aumento real da produtividade por hectare mapeado." },
    { texto: "🛡️ Redução da exposição humana a produtos químicos perigosos." }
];

// Renderizando os Cards de Soluções
const cardsContainer = document.getElementById('cards-container');
solucoesDados.forEach(item => {
    const card = document.createElement('article');
    card.classList.add('card');
    card.innerHTML = `
        <h3>${item.titulo}</h3>
        <p>${item.descricao}</p>
    `;
    cardsContainer.appendChild(card);
});

// Renderizando os Slides do Carrossel
const carouselTrack = document.getElementById('carousel-track');
beneficiosDados.forEach((item, index) => {
    const slide = document.createElement('div');
    slide.classList.add('carousel-slide');
    // Controle ARIA para garantir leitura adequada
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `Slide ${index + 1} de ${beneficiosDados.length}`);
    slide.innerHTML = `<p>${item.texto}</p>`;
    carouselTrack.appendChild(slide);
});

// ==========================================
// 2. ACESSIBILIDADE (FONTE E ALTO CONTRASTE)
// ==========================================

// Alto Contraste
const btnContrast = document.getElementById('btn-contrast');
btnContrast.addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
    const isContrast = document.body.classList