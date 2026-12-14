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

// Google Analytics com consentimento (LGPD)
(function () {
  var GA_ID = 'G-W2M7NZ3TXM';
  function carregarAnalytics() {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
  }
  var escolha = null;
  try { escolha = localStorage.getItem('ans-consentimento'); } catch (e) {}
  if (escolha === 'aceito') { carregarAnalytics(); return; }
  if (escolha === 'recusado') { return; }
  var caixa = document.createElement('div');
  caixa.className = 'consentimento';
  caixa.innerHTML = '<p>Usamos cookies de estatística (Google Analytics) para saber quantas pessoas visitam o site e de quais cidades. Você aceita?</p>' +
    '<div class="acoes-consent"><button type="button" class="aceitar">Aceitar</button>' +
    '<button type="button" class="recusar">Recusar</button></div>';
  document.body.appendChild(caixa);
  caixa.querySelector('.aceitar').addEventListener('click', function () {
    try { localStorage.setItem('ans-consentimento', 'aceito'); } catch (e) {}
    caixa.remove(); carregarAnalytics();
  });
  caixa.querySelector('.recusar').addEventListener('click', function () {
    try { localStorage.setItem('ans-consentimento', 'recusado'); } catch (e) {}
    caixa.remove();
  });
})();
