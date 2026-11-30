const tela = document.getElementById("tela-jogo");
const pincel = tela.getContext("2d");

const textoRodada = document.getElementById("texto-rodada");
const textoPontos = document.getElementById("texto-pontos");
const textoVidas = document.getElementById("texto-vidas");
const textoDesafio = document.getElementById("texto-desafio");
const textoRestantes = document.getElementById("texto-restantes");
const barraFeedback = document.getElementById("barra-feedback");

const overlayInicio = document.getElementById("overlay-inicio");
const overlayFim = document.getElementById("overlay-fim");
const tituloFim = document.getElementById("titulo-fim");
const resumoFim = document.getElementById("resumo-fim");
const pontosFinais = document.getElementById("pontos-finais");
const tempoFinal = document.getElementById("tempo-final");

const btnIniciar = document.getElementById("btn-iniciar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnTema = document.getElementById("btn-tema");
const botoesDirecionais = document.querySelectorAll(".btn-direcional");

const prefereMenosAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const TAMANHO_BLOCO = 40;
const COLUNAS = 11;
const LINHAS = 9;

// Mapa da Feira Livre (1 = barraca/parede, 0 = corredor)
const MAPA_BASE = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 0, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

// As 5 rodadas com conteudo de Ciencias (Alimentacao Saudavel)
const RODADAS = [
  {
    numero: 1,
    titulo: "Coma todas as FRUTAS e VERDURAS (Vitaminas)",
    velocidadeVilao: 900,
    quantidadeViloes: 1,
    itens: [
      { emoji: "\uD83C\uDF4E", nome: "Ma\u00e7\u00e3", certo: true, motivo: "A ma\u00e7\u00e3 \u00e9 rica em fibras e vitaminas que protegem o corpo!" },
      { emoji: "\uD83E\uDD66", nome: "Br\u00f3colis", certo: true, motivo: "O br\u00f3colis fortalece a imunidade com vitaminas e minerais!" },
      { emoji: "\uD83C\uDF4C", nome: "Banana", certo: true, motivo: "A banana fornece energia saud\u00e1vel e pot\u00e1ssio para os m\u00fasculos!" },
      { emoji: "\uD83E\uDD55", nome: "Cenoura", certo: true, motivo: "A cenoura tem vitamina A, \u00f3tima para a vis\u00e3o e a pele!" },
      { emoji: "\uD83E\uDD64", nome: "Refrigerante", certo: false, motivo: "Refrigerante \u00e9 ultraprocessado e tem excesso de a\u00e7\u00facar!" },
      { emoji: "\uD83C\uDF5F", nome: "Batata frita", certo: false, motivo: "Fritura de pacote tem excesso de gordura e s\u00f3dio!" }
    ]
  },
  {
    numero: 2,
    titulo: "Coma alimentos ricos em PROTE\u00cdNAS (Construtores)",
    velocidadeVilao: 820,
    quantidadeViloes: 1,
    itens: [
      { emoji: "\uD83E\uDD5A", nome: "Ovo", certo: true, motivo: "O ovo \u00e9 uma excelente fonte de prote\u00ednas para formar m\u00fasculos!" },
      { emoji: "\uD83E\uDED8", nome: "Feij\u00e3o", certo: true, motivo: "O feij\u00e3o fornece prote\u00edna vegetal e ferro contra a anemia!" },
      { emoji: "\uD83D\uDC1F", nome: "Peixe", certo: true, motivo: "O peixe tem prote\u00ednas leves e gorduras boas para o c\u00e9rebro!" },
      { emoji: "\uD83E\uDD5B", nome: "Leite", certo: true, motivo: "O leite traz prote\u00ednas e c\u00e1lcio para deixar os ossos fortes!" },
      { emoji: "\uD83C\uDF6D", nome: "Pirulito", certo: false, motivo: "Pirulito \u00e9 s\u00f3 a\u00e7\u00facar puro e n\u00e3o ajuda a construir o corpo!" },
      { emoji: "\uD83C\uDF69", nome: "Rosquinha doce", certo: false, motivo: "Tem muito a\u00e7\u00facar e gordura, sem prote\u00ednas suficientes!" }
    ]
  },
  {
    numero: 3,
    titulo: "Coma CARBOIDRATOS NATURAIS (Energia limpa)",
    velocidadeVilao: 750,
    quantidadeViloes: 2,
    itens: [
      { emoji: "\uD83C\uDF5A", nome: "Arroz", certo: true, motivo: "O arroz d\u00e1 energia duradoura para estudar e brincar!" },
      { emoji: "\uD83C\uDF3D", nome: "Milho", certo: true, motivo: "O milho \u00e9 um alimento natural rico em carboidratos e fibras!" },
      { emoji: "\uD83E\uDD54", nome: "Batata cozida", certo: true, motivo: "A batata cozida fornece energia saud\u00e1vel sem excesso de \u00f3leo!" },
      { emoji: "\uD83C\uDF5E", nome: "P\u00e3o integral", certo: true, motivo: "O p\u00e3o integral libera energia aos poucos e tem fibras!" },
      { emoji: "\uD83E\uDDC1", nome: "Bolinho recheado", certo: false, motivo: "Bolinhos industrializados t\u00eam a\u00e7\u00facar e conservantes em excesso!" },
      { emoji: "\uD83C\uDF6B", nome: "Chocolate ao leite", certo: false, motivo: "Em excesso, traz muito a\u00e7\u00facar e gordura saturada!" }
    ]
  },
  {
    numero: 4,
    titulo: "Coma alimentos IN NATURA (Direto da natureza)",
    velocidadeVilao: 680,
    quantidadeViloes: 2,
    itens: [
      { emoji: "\uD83C\uDF49", nome: "Melancia", certo: true, motivo: "A melancia \u00e9 in natura e hidrata o corpo com muita \u00e1gua!" },
      { emoji: "\uD83C\uDF45", nome: "Tomate", certo: true, motivo: "O tomate vem direto da planta, sem aditivos qu\u00edmicos!" },
      { emoji: "\uD83E\uDD51", nome: "Abacate", certo: true, motivo: "O abacate \u00e9 natural e tem gorduras boas para o cora\u00e7\u00e3o!" },
      { emoji: "\uD83C\uDF47", nome: "Uva", certo: true, motivo: "A uva \u00e9 uma fruta natural cheia de antioxidantes!" },
      { emoji: "\uD83C\uDF2D", nome: "Salsicha", certo: false, motivo: "Salsicha \u00e9 um embutido ultraprocessado com muito s\u00f3dio!" },
      { emoji: "\uD83E\uDDC3", nome: "Suco de caixinha", certo: false, motivo: "Sucos de caixinha costumam ter a\u00e7\u00facar adicionado e corantes!" }
    ]
  },
  {
    numero: 5,
    titulo: "DESAFIO FINAL: Monte um prato equilibrado e natural!",
    velocidadeVilao: 620,
    quantidadeViloes: 3,
    itens: [
      { emoji: "\uD83E\uDD57", nome: "Salada verde", certo: true, motivo: "Folhas verdes regulam o intestino e trazem vitaminas!" },
      { emoji: "\uD83C\uDF57", nome: "Frango grelhado", certo: true, motivo: "Frango grelhado garante prote\u00ednas sem excesso de \u00f3leo!" },
      { emoji: "\uD83C\uDF4A", nome: "Laranja", certo: true, motivo: "A laranja tem vitamina C, que ajuda na absor\u00e7\u00e3o de ferro!" },
      { emoji: "\uD83E\uDD5C", nome: "Castanhas", certo: true, motivo: "Castanhas d\u00e3o energia e gorduras saud\u00e1veis!" },
      { emoji: "\uD83D\uDCA7", nome: "\u00c1gua", certo: true, motivo: "A \u00e1gua \u00e9 essencial para todas as rea\u00e7\u00f5es do nosso corpo!" },
      { emoji: "\uD83C\uDF54", nome: "Fast-food", certo: false, motivo: "Lanches ultraprocessados t\u00eam excesso de sal e gorduras ruins!" },
      { emoji: "\uD83C\uDF6C", nome: "Bala", certo: false, motivo: "Balas causam picos de a\u00e7\u00facar no sangue e c\u00e1ries!" }
    ]
  }
];

let estado = {
  jogando: false,
  indiceRodada: 0,
  pontos: 0,
  vidas: 3,
  tempoInicio: 0,
  jogador: { col: 1, lin: 1, bocaAberta: true },
  bichosAlimentos: [],
  viloes: [],
  ultimoMovimentoVilao: 0,
  ultimoMovimentoAlimento: 0,
  invulneravelAte: 0,
  idAnimacao: null
};

const POSICOES_LIVRES = [
  { col: 3, lin: 1 }, { col: 7, lin: 1 }, { col: 9, lin: 1 },
  { col: 1, lin: 3 }, { col: 4, lin: 3 }, { col: 6, lin: 3 }, { col: 9, lin: 3 },
  { col: 1, lin: 5 }, { col: 3, lin: 5 }, { col: 5, lin: 5 }, { col: 7, lin: 5 }, { col: 9, lin: 5 },
  { col: 1, lin: 7 }, { col: 4, lin: 7 }, { col: 6, lin: 7 }, { col: 9, lin: 7 }
];

function embaralhar(lista) {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copia[i];
    copia[i] = copia[j];
    copia[j] = temp;
  }
  return copia;
}

function mostrarFeedback(texto, tipo) {
  barraFeedback.textContent = texto;
  barraFeedback.className = "barra-feedback " + (tipo || "neutro");
}

function atualizarPlacar() {
  const rodadaAtual = RODADAS[estado.indiceRodada];
  textoRodada.textContent = (estado.indiceRodada + 1) + "/" + RODADAS.length;
  textoPontos.textContent = estado.pontos;
  textoVidas.textContent = estado.vidas > 0 ? "\u2764\uFE0F".repeat(estado.vidas) : "\uD83D\uDC94";

  if (rodadaAtual) {
    textoDesafio.textContent = rodadaAtual.titulo;
    const faltam = estado.bichosAlimentos.filter(function(item) { return item.certo; }).length;
    textoRestantes.textContent = faltam;
  }
}

function carregarRodada(indice) {
  estado.indiceRodada = indice;
  estado.jogador = { col: 1, lin: 1, bocaAberta: true };

  const dadosRodada = RODADAS[indice];
  const locais = embaralhar(POSICOES_LIVRES);

  estado.bichosAlimentos = dadosRodada.itens.map(function(item, idx) {
    const pos = locais[idx % locais.length];
    return {
      emoji: item.emoji,
      nome: item.nome,
      certo: item.certo,
      motivo: item.motivo,
      col: pos.col,
      lin: pos.lin
    };
  });

  const cantosViloes = [
    { col: 9, lin: 7, emoji: "\uD83D\uDC7E" },
    { col: 9, lin: 1, emoji: "\uD83E\uDDA0" },
    { col: 1, lin: 7, emoji: "\uD83D\uDC79" }
  ];

  estado.viloes = [];
  for (let i = 0; i < dadosRodada.quantidadeViloes; i++) {
    estado.viloes.push({
      col: cantosViloes[i].col,
      lin: cantosViloes[i].lin,
      emoji: cantosViloes[i].emoji
    });
  }

  atualizarPlacar();
  mostrarFeedback("Fase " + (indice + 1) + ": " + dadosRodada.titulo, "neutro");
  avisarAlturaPortal();
}

function iniciarJogo() {
  estado.jogando = true;
  estado.pontos = 0;
  estado.vidas = 3;
  estado.tempoInicio = Date.now();
  estado.invulneravelAte = 0;

  overlayInicio.classList.add("oculto");
  overlayFim.classList.add("oculto");

  carregarRodada(0);

  if (estado.idAnimacao) {
    cancelAnimationFrame(estado.idAnimacao);
  }
  estado.idAnimacao = requestAnimationFrame(cicloDoJogo);
}

function encerrarJogo(venceu) {
  estado.jogando = false;
  const tempoTotalMs = Date.now() - estado.tempoInicio;
  const segundos = Math.round(tempoTotalMs / 1000);

  tituloFim.textContent = venceu ? "\uD83C\uDFC6 Parab\u00e9ns! Voc\u00ea zerou o Pac-Nutri!" : "\uD83D\uDC94 Fim de Jogo!";
  resumoFim.textContent = venceu
    ? "Voc\u00ea completou todas as 5 fases e mostrou que manda bem em alimenta\u00e7\u00e3o saud\u00e1vel!"
    : "Os alimentos ultraprocessados venceram desta vez. Que tal tentar de novo?";

  pontosFinais.textContent = estado.pontos;
  tempoFinal.textContent = segundos + "s";
  overlayFim.classList.remove("oculto");

  window.parent.postMessage({
    type: "vrgame:finish",
    score: estado.pontos,
    maxScore: 220,
    timeMs: tempoTotalMs,
    detail: { jogo: "pac-nutri" }
  }, "*");

  avisarAlturaPortal();
}

function podeAndar(col, lin) {
  if (lin < 0 || lin >= LINHAS || col < 0 || col >= COLUNAS) return false;
  return MAPA_BASE[lin][col] === 0;
}

function moverJogador(direcao) {
  if (!estado.jogando) return;

  let novaCol = estado.jogador.col;
  let novaLin = estado.jogador.lin;

  if (direcao === "cima") novaLin--;
  if (direcao === "baixo") novaLin++;
  if (direcao === "esquerda") novaCol--;
  if (direcao === "direita") novaCol++;

  if (podeAndar(novaCol, novaLin)) {
    estado.jogador.col = novaCol;
    estado.jogador.lin = novaLin;
    if (!prefereMenosAnimacao) {
      estado.jogador.bocaAberta = !estado.jogador.bocaAberta;
    }
    verificarColisoes();
  }
}

function atualizarViloes(agora) {
  const rodadaAtual = RODADAS[estado.indiceRodada];
  if (agora - estado.ultimoMovimentoVilao < rodadaAtual.velocidadeVilao) return;
  estado.ultimoMovimentoVilao = agora;

  const direcoes = [
    { dc: 0, dl: -1 },
    { dc: 0, dl: 1 },
    { dc: -1, dl: 0 },
    { dc: 1, dl: 0 }
  ];

  estado.viloes.forEach(function(vilao) {
    const opcoesValidas = direcoes.filter(function(d) {
      return podeAndar(vilao.col + d.dc, vilao.lin + d.dl);
    });
    if (opcoesValidas.length === 0) return;

    let escolha = opcoesValidas[Math.floor(Math.random() * opcoesValidas.length)];
    if (Math.random() < 0.6) {
      opcoesValidas.sort(function(a, b) {
        const distA = Math.hypot((vilao.col + a.dc) - estado.jogador.col, (vilao.lin + a.dl) - estado.jogador.lin);
        const distB = Math.hypot((vilao.col + b.dc) - estado.jogador.col, (vilao.lin + b.dl) - estado.jogador.lin);
        return distA - distB;
      });
      escolha = opcoesValidas[0];
    }

    vilao.col += escolha.dc;
    vilao.lin += escolha.dl;
  });

  verificarColisoes();
}

function atualizarBichosAlimentos(agora) {
  if (agora - estado.ultimoMovimentoAlimento < 1400) return;
  estado.ultimoMovimentoAlimento = agora;

  const direcoes = [
    { dc: 0, dl: -1 }, { dc: 0, dl: 1 },
    { dc: -1, dl: 0 }, { dc: 1, dl: 0 }
  ];

  estado.bichosAlimentos.forEach(function(bicho) {
    const opcoes = direcoes.filter(function(d) {
      return podeAndar(bicho.col + d.dc, bicho.lin + d.dl);
    });
    if (opcoes.length > 0 && Math.random() < 0.5) {
      const dir = opcoes[Math.floor(Math.random() * opcoes.length)];
      bicho.col += dir.dc;
      bicho.lin += dir.dl;
    }
  });

  verificarColisoes();
}

function verificarColisoes() {
  if (!estado.jogando) return;

  for (let i = estado.bichosAlimentos.length - 1; i >= 0; i--) {
    const item = estado.bichosAlimentos[i];
    if (item.col === estado.jogador.col && item.lin === estado.jogador.lin) {
      estado.bichosAlimentos.splice(i, 1);

      if (item.certo) {
        estado.pontos += 10;
        mostrarFeedback("\u2705 " + item.nome + ": " + item.motivo, "acerto");
      } else {
        estado.vidas--;
        mostrarFeedback("\u274C Ops! " + item.nome + ": " + item.motivo, "erro");
      }

      atualizarPlacar();

      if (estado.vidas <= 0) {
        encerrarJogo(false);
        return;
      }

      const faltamCertos = estado.bichosAlimentos.filter(function(b) { return b.certo; }).length;
      if (faltamCertos === 0) {
        if (estado.indiceRodada + 1 < RODADAS.length) {
          carregarRodada(estado.indiceRodada + 1);
        } else {
          encerrarJogo(true);
        }
        return;
      }
    }
  }

  const agora = Date.now();
  if (agora > estado.invulneravelAte) {
    const bateuVilao = estado.viloes.some(function(v) {
      return v.col === estado.jogador.col && v.lin === estado.jogador.lin;
    });
    if (bateuVilao) {
      estado.vidas--;
      estado.invulneravelAte = agora + 1500;
      mostrarFeedback("\u26A0\uFE0F Cuidado! Voc\u00ea encostou no Monstro do Excesso de A\u00e7\u00facar e perdeu 1 vida!", "erro");
      atualizarPlacar();

      if (estado.vidas <= 0) {
        encerrarJogo(false);
      }
    }
  }
}

function desenhar() {
  const estilos = getComputedStyle(document.body);
  const corPiso = estilos.getPropertyValue("--cor-piso-labirinto").trim() || "#fefce8";
  const corParede = estilos.getPropertyValue("--cor-parede-labirinto").trim() || "#15803d";
  const corBordaParede = estilos.getPropertyValue("--cor-parede-borda").trim() || "#166534";

  pincel.clearRect(0, 0, tela.width, tela.height);

  for (let lin = 0; lin < LINHAS; lin++) {
    for (let col = 0; col < COLUNAS; col++) {
      const x = col * TAMANHO_BLOCO;
      const y = lin * TAMANHO_BLOCO;

      if (MAPA_BASE[lin][col] === 1) {
        pincel.fillStyle = corParede;
        pincel.fillRect(x, y, TAMANHO_BLOCO, TAMANHO_BLOCO);
        pincel.strokeStyle = corBordaParede;
        pincel.lineWidth = 2;
        pincel.strokeRect(x + 1, y + 1, TAMANHO_BLOCO - 2, TAMANHO_BLOCO - 2);
      } else {
        pincel.fillStyle = corPiso;
        pincel.fillRect(x, y, TAMANHO_BLOCO, TAMANHO_BLOCO);
      }
    }
  }

  pincel.textAlign = "center";
  pincel.textBaseline = "middle";
  pincel.font = "24px sans-serif";

  estado.bichosAlimentos.forEach(function(item) {
    const cx = item.col * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;
    const cy = item.lin * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;

    pincel.fillStyle = "#64748b";
    pincel.fillRect(cx - 8, cy + 12, 5, 4);
    pincel.fillRect(cx + 3, cy + 12, 5, 4);

    pincel.fillText(item.emoji, cx, cy);
  });

  estado.viloes.forEach(function(vilao) {
    const cx = vilao.col * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;
    const cy = vilao.lin * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;
    pincel.fillText(vilao.emoji, cx, cy);
  });

  const jx = estado.jogador.col * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;
  const jy = estado.jogador.lin * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;

  const invulneravel = Date.now() < estado.invulneravelAte;
  pincel.globalAlpha = invulneravel ? 0.5 : 1;

  pincel.fillStyle = "#facc15";
  pincel.beginPath();
  if (estado.jogador.bocaAberta) {
    pincel.arc(jx, jy, 15, 0.25 * Math.PI, 1.75 * Math.PI);
    pincel.lineTo(jx, jy);
  } else {
    pincel.arc(jx, jy, 15, 0, 2 * Math.PI);
  }
  pincel.fill();
  pincel.strokeStyle = "#854d0e";
  pincel.lineWidth = 2;
  pincel.stroke();

  pincel.fillStyle = "#1e293b";
  pincel.beginPath();
  pincel.arc(jx + 2, jy - 7, 2.5, 0, 2 * Math.PI);
  pincel.fill();

  pincel.globalAlpha = 1;
}

function cicloDoJogo(agora) {
  if (!estado.jogando) return;

  atualizarViloes(agora);
  atualizarBichosAlimentos(agora);
  desenhar();

  estado.idAnimacao = requestAnimationFrame(cicloDoJogo);
}

window.addEventListener("keydown", function(evento) {
  const tecla = evento.key.toLowerCase();
  if (tecla === "arrowup" || tecla === "w") {
    evento.preventDefault();
    moverJogador("cima");
  } else if (tecla === "arrowdown" || tecla === "s") {
    evento.preventDefault();
    moverJogador("baixo");
  } else if (tecla === "arrowleft" || tecla === "a") {
    evento.preventDefault();
    moverJogador("esquerda");
  } else if (tecla === "arrowright" || tecla === "d") {
    evento.preventDefault();
    moverJogador("direita");
  }
});

botoesDirecionais.forEach(function(botao) {
  botao.addEventListener("click", function() {
    const dir = botao.getAttribute("data-dir");
    moverJogador(dir);
    desenhar();
  });
});

function aplicarTema(tema) {
  if (tema === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  desenhar();
}

btnTema.addEventListener("click", function() {
  const escuroAtivo = document.documentElement.getAttribute("data-theme") === "dark";
  aplicarTema(escuroAtivo ? "light" : "dark");
});

btnIniciar.addEventListener("click", iniciarJogo);
btnReiniciar.addEventListener("click", iniciarJogo);

function avisarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", function(evento) {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && dados.theme) {
    aplicarTema(dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(function() {});
    } else {
      document.exitFullscreen().catch(function() {});
    }
  }
});

window.addEventListener("resize", avisarAlturaPortal);

window.addEventListener("load", function() {
  desenhar();
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  avisarAlturaPortal();
});