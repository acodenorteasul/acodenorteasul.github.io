document.getElementById('ano').textContent = new Date().getFullYear();

document.querySelectorAll('.filtro').forEach(function (btn) {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filtro').forEach(function (b) { b.classList.remove('ativo'); });
    btn.classList.add('ativo');
    var f = btn.getAttribute('data-filtro');
    document.querySelectorAll('.card').forEach(function (card) {
      card.hidden = !(f === 'todas' || card.getAttribute('data-cat') === f);
    });
  });
});
