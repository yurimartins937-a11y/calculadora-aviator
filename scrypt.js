function calcular() {
  const entrada = document.getElementById('multiplicadores').value;
  const valores = entrada.split(',').map(v => parseFloat(v.trim())).filter(v => !isNaN(v));

  if (valores.length === 0) {
    alert('Por favor, insira pelo menos um valor válido.');
    return;
  }

  const media = calcularMedia(valores);
  const desvio = calcularDesvio(valores);
  const sugestao = media.toFixed(2); // estratégia simples: usar a média como sugestão de saque

  document.getElementById('media').innerText = media.toFixed(2);
  document.getElementById('desvio').innerText = desvio.toFixed(2);
  document.getElementById('sugestao').innerText = `${sugestao}x`;

  desenharGrafico(valores);
}

function calcularMedia(valores) {
  const soma = valores.reduce((a, b) => a + b, 0);
  return soma / valores.length;
}

function calcularDesvio(valores) {
  const media = calcularMedia(valores);
  const variancia = valores.reduce((soma, v) => soma + Math.pow(v - media, 2), 0) / valores.length;
  return Math.sqrt(variancia);
}

let graficoAtual = null;

function desenharGrafico(valores) {
  const ctx = document.getElementById('grafico').getContext('2d');

  // Destruir gráfico anterior se existir
  if (graficoAtual) {
    graficoAtual.destroy();
  }

  graficoAtual = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: valores.map((_, i) => `Rodada ${i + 1}`),
      datasets: [{
        label: 'Multiplicadores',
        data: valores,
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}
