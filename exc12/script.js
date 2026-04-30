const btn = document.querySelector('.btn-ripple');

btn.onmousemove = function(e) {
    // Calcula a posição do rato relativa ao botão
    const x = e.pageX - btn.offsetLeft;
    const y = e.pageY - btn.offsetTop;

    // Define as variáveis no CSS
    btn.style.setProperty('--x', x + 'px');
    btn.style.setProperty('--y', y + 'px');
};