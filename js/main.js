/* Perguntas frequentes: abrir e fechar com animação suave */
const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('details').forEach((detalhe) => {
  const resumo = detalhe.querySelector('summary');
  let animacao = null;

  resumo.addEventListener('click', (evento) => {
    if (reduzirMovimento) return;      // sem animação: comportamento normal
    evento.preventDefault();
    if (animacao) animacao.cancel();

    const abrindo = !detalhe.open;
    const alturaInicio = detalhe.offsetHeight;

    detalhe.style.overflow = 'hidden';
    if (abrindo) {
      detalhe.open = true;
    } else {
      detalhe.classList.add('fechando');
    }

    const alturaFechada = resumo.offsetHeight + (detalhe.offsetHeight - detalhe.clientHeight);
    const alturaFim = abrindo ? detalhe.offsetHeight : alturaFechada;

    animacao = detalhe.animate(
      { height: [`${alturaInicio}px`, `${alturaFim}px`] },
      { duration: 300, easing: 'ease' }
    );

    animacao.onfinish = () => {
      if (!abrindo) detalhe.open = false;
      detalhe.classList.remove('fechando');
      detalhe.style.overflow = '';
      animacao = null;
    };
  });
});