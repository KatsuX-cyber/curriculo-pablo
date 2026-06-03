/**
 * Currículo Profissional - Pablo da Silva Vianna
 * Funcionalidades interativas
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Funcionalidade de impressão / Download de PDF
    const downloadPdfBtn = document.getElementById('downloadPdfBtn');
    
    if (downloadPdfBtn) {
        downloadPdfBtn.addEventListener('click', () => {
            // A função window.print() invoca o diálogo de impressão do navegador,
            // permitindo que o usuário "Salve como PDF". O CSS @media print 
            // garante que o visual seja perfeito para o documento gerado.
            window.print();
        });
    }

    // Animação de entrada suave para as barras de progresso (opcional, para UI mais rica)
    // Para funcionar, a largura seria 0 no CSS e setada via JS, 
    // mas para simplificar e garantir fallback, mantivemos no HTML e o JS apenas confirma o carregamento
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(bar => {
        // Pega a largura do style inline
        const width = bar.style.width;
        // Zera momentaneamente
        bar.style.width = '0%';
        
        // Aplica a largura final com um pequeno delay para ativar a transição CSS
        setTimeout(() => {
            bar.style.width = width;
        }, 300);
    });
});
