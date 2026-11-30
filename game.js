/*
 * // Elementos da tela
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

// Verifica se o aparelho prefere menos animação
const prefereMenosAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Tamanho de cada quadrado do labirinto (11 colunas x 9 linhas = 440x360 pixels)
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

// As 5 rodadas com conteúdo de Ciências (Alimentação Saudável)
const RODADAS = [
  {
    numero: 1,
    titulo: "Coma todas as FRUTAS e VERDURAS (Vitaminas)",
    velocidadeVilao: 900,
    quantidadeViloes: 1,
    itens: [
      { emoji: "🍎", nome: "Maçã", certo: true, motivo: "A maçã é rica em fibras e vitaminas que protegem o corpo!" },
      { emoji: "🥦", nome: "Brócolis", certo: true, motivo: "O brócolis fortalece a imunidade com vitaminas e minerais!" },
      { emoji: "🍌", nome: "Banana", certo: true, motivo: "A banana fornece energia saudável e potássio para os músculos!" },
      { emoji: "🥕", nome: "Cenoura", certo: true, motivo: "A cenoura tem vitamina A, ótima para a visão e a pele!" },
      { emoji: "🥤", nome: "Refrigerante", certo: false, motivo: "Refrigerante é ultraprocessado e tem excesso de açúcar!" },
      { emoji: "🍟", nome: "Batata frita", certo: false, motivo: "Fritura de pacote tem excesso de gordura e sódio!" }
    ]
  },
  {
    numero: 2,
    titulo: "Coma alimentos ricos em PROTEÍNAS (Construtores)",
    velocidadeVilao: 820,
    quantidadeViloes: 1,
    itens: [
      { emoji: "🥚", nome: "Ovo", certo: true, motivo: "O ovo é uma excelente fonte de proteínas para formar músculos!" },
      { emoji: "🫘", nome: "Feijão", certo: true, motivo: "O feijão fornece proteína vegetal e ferro contra a anemia!" },
      { emoji: "🐟", nome: "Peixe", certo: true, motivo: "O peixe tem proteínas leves e gorduras boas para o cérebro!" },
      { emoji: "🥛", nome: "Leite", certo: true, motivo: "O leite traz proteínas e cálcio para deixar os ossos fortes!" },
      { emoji: "🍭", nome: "Pirulito", certo: false, motivo: "Pirulito é só açúcar puro e não ajuda a construir o corpo!" },
      { emoji: "🍩", nome: "Rosquinha doce", certo: false, motivo: "Tem muito açúcar e gordura, sem proteínas suficientes!" }
    ]
  },
  {
    numero: 3,
    titulo: "Coma CARBOIDRATOS NATURAIS (Energia limpa)",
    velocidadeVilao: 750,
    quantidadeViloes: 2,
    itens: [
      { emoji: "🍚", nome: "Arroz", certo: true, motivo: "O arroz dá energia duradoura para estudar e brincar!" },
      { emoji: "🌽", nome: "Milho", certo: true, motivo: "O milho é um alimento natural rico em carboidratos e fibras!" },
      { emoji: "🥔", nome: "Batata cozida", certo: true, motivo: "A batata cozida fornece energia saudável sem excesso de óleo!" },
      { emoji: "🍞", nome: "Pão integral", certo: true, motivo: "O pão integral libera energia aos poucos e tem fibras!" },
      { emoji: "🧁", nome: "Bolinho recheado", certo: false, motivo: "Bolinhos industrializados têm açúcar e conservantes em excesso!" },
      { emoji: "🍫", nome: "Chocolate ao leite", certo: false, motivo: "Em excesso, traz muito açúcar e gordura saturada!" }
    ]
  },
  {
    numero: 4,
    titulo: "Coma alimentos IN NATURA (Direto da natureza)",
    velocidadeVilao: 680,
    quantidadeViloes: 2,
    itens: [
      { emoji: "🍉", nome: "Melancia", certo: true, motivo: "A melancia é in natura e hidrata o corpo com muita água!" },
      { emoji: "🍅", nome: "Tomate", certo: true, motivo: "O tomate vem direto da planta, sem aditivos químicos!" },
      { emoji: "🥑", nome: "Abacate", certo: true, motivo: "O abacate é natural e tem gorduras boas para o coração!" },
      { emoji: "🍇", nome: "Uva", certo: true, motivo: "A uva é uma fruta natural cheia de antioxidantes!" },
      { emoji: "🌭", nome: "Salsicha", certo: false, motivo: "Salsicha é um embutido ultraprocessado com muito sódio!" },
      { emoji: "🧃", nome: "Suco de caixinha", certo: false, motivo: "Sucos de caixinha costumam ter açúcar adicionado e corantes!" }
    ]
  },
  {
    numero: 5,
    titulo: "DESAFIO FINAL: Monte um prato equilibrado e natural!",
    velocidadeVilao: 620,
    quantidadeViloes: 3,
    itens: [
      { emoji: "🥗", nome: "Salada verde", certo: true, motivo: "Folhas verdes regulam o intestino e trazem vitaminas!" },
      { emoji: "🍗", nome: "Frango grelhado", certo: true, motivo: "Frango grelhado garante proteínas sem excesso de óleo!" },
      { emoji: "🍊", nome: "Laranja", certo: true, motivo: "A laranja tem vitamina C, que ajuda na absorção de ferro!" },
      { emoji: "🥜", nome: "Castanhas", certo: true, motivo: "Castanhas dão energia e gorduras saudáveis!" },
      { emoji: "💧", nome: "Água", certo: true, motivo: "A água é essencial para todas as reações do nosso corpo!" },
      { emoji: "🍔", nome: "Fast-food", certo: false, motivo: "Lanches ultraprocessados têm excesso de sal e gorduras ruins!" },
      { emoji: "🍬", nome: "Bala", certo: false, motivo: "Balas causam picos de açúcar no sangue e cáries!" }
    ]
  }
];

// Estado atual do jogo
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

// Posições livres no labirinto para espalhar os bichinhos
const POSICOES_LIVRES = [
  { col: 3, lin: 1 }, { col: 7, lin: 1 }, { col: 9, lin: 1 },
  { col: 1, lin: 3 }, { col: 4, lin: 3 }, { col: 6, lin: 3 }, { col: 9, lin: 3 },
  { col: 1, lin: 5 }, { col: 3, lin: 5 }, { col: 5, lin: 5 }, { col: 7, lin: 5 }, { col: 9, lin: 5 },
  { col: 1, lin: 7 }, { col: 4, lin: 7 }, { col: 6, lin: 7 }, { col: 9, lin: 7 }
];

// Embaralha uma lista de forma aleatória
function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Atualiza a barra educativa com cor de acerto, erro ou neutro
function mostrarFeedback(texto, tipo = "neutro") {
  barraFeedback.textContent = texto;
  barraFeedback.className = `barra-feedback ${tipo}`;
}

// Atualiza os textos do placar no topo
function atualizarPlacar() {
  const rodadaAtual = RODADAS[estado.indiceRodada];
  textoRodada.textContent = `${estado.indiceRodada + 1}/${RODADAS.length}`;
  textoPontos.textContent = estado.pontos;
  textoVidas.textContent = "❤️".repeat(Math.max(0, estado.vidas)) || "💔";

  if (rodadaAtual) {
    textoDesafio.textContent = rodadaAtual.titulo;
    const faltam = estado.bichosAlimentos.filter(item => item.certo).length;
    textoRestantes.textContent = faltam;
  }
}

// Prepara os bichinhos dos alimentos e os vilões da rodada atual
function carregarRodada(indice) {
  estado.indiceRodada = indice;
  estado.jogador = { col: 1, lin: 1, bocaAberta: true };

  const dadosRodada = RODADAS[indice];
  const locais = embaralhar(POSICOES_LIVRES);

  // Cria os bichinhos dos alimentos (alguns andam devagar pelo labirinto)
  estado.bichosAlimentos = dadosRodada.itens.map((item, idx) => {
    const pos = locais[idx % locais.length];
    return {
      ...item,
      col: pos.col,
      lin: pos.lin
    };
  });

  // Cria os bicho-vilões (Excesso de Açúcar e Gordura) nos cantos distantes
  const cantosViloes = [
    { col: 9, lin: 7, emoji: "👾" },
    { col: 9, lin: 1, emoji: "🦠" },
    { col: 1, lin: 7, emoji: "👹" }
  ];

  estado.viloes = [];
  for (let i = 0; i < dadosRodada.quantidadeViloes; i++) {
    estado.viloes.push({ ...cantosViloes[i] });
  }

  atualizarPlacar();
  mostrarFeedback(`Fase ${indice + 1}: ${dadosRodada.titulo}`, "neutro");
  avisarAlturaPortal();
}

// Inicia uma nova partida do zero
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

// Finaliza o jogo (vitória ou derrota) e avisa o portal
function encerrarJogo(venceu) {
  estado.jogando = false;
  const tempoTotalMs = Date.now() - estado.tempoInicio;
  const segundos = Math.round(tempoTotalMs / 1000);

  tituloFim.textContent = venceu ? "🏆 Parabéns! Você zerou o Pac-Nutri!" : "💔 Fim de Jogo!";
  resumoFim.textContent = venceu
    ? "Você completou todas as 5 fases e mostrou que manda bem em alimentação saudável!"
    : "Os alimentos ultraprocessados venceram desta vez. Que tal tentar de novo?";

  pontosFinais.textContent = estado.pontos;
  tempoFinal.textContent = `${segundos}s`;
  overlayFim.classList.remove("oculto");

  // Envia o resultado final para o portal escolar
  window.parent.postMessage({
    type: "vrgame:finish",
    score: estado.pontos,
    maxScore: 220,
    timeMs: tempoTotalMs,
    detail: { jogo: "pac-nutri" }
  }, "*");

  avisarAlturaPortal();
}

// Verifica se uma posição no mapa é corredor livre
function podeAndar(col, lin) {
  if (lin < 0 || lin >= LINHAS || col < 0 || col >= COLUNAS) return false;
  return MAPA_BASE[lin][col] === 0;
}

// Move o personagem do jogador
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

// Move os bicho-vilões em direção ao jogador ou aleatoriamente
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

  estado.viloes.forEach(vilao => {
    const opcoesValidas = direcoes.filter(d => podeAndar(vilao.col + d.dc, vilao.lin + d.dl));
    if (opcoesValidas.length === 0) return;

    // 60% de chance de perseguir o jogador, 40% de andar aleatoriamente
    let escolha = opcoesValidas[Math.floor(Math.random() * opcoesValidas.length)];
    if (Math.random() < 0.6) {
      opcoesValidas.sort((a, b) => {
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

// Faz os bichinhos dos alimentos passearem devagar pelos corredores
function atualizarBichosAlimentos(agora) {
  if (agora - estado.ultimoMovimentoAlimento < 1400) return;
  estado.ultimoMovimentoAlimento = agora;

  const direcoes = [
    { dc: 0, dl: -1 }, { dc: 0, dl: 1 },
    { dc: -1, dl: 0 }, { dc: 1, dl: 0 }
  ];

  estado.bichosAlimentos.forEach(bicho => {
    const opcoes = direcoes.filter(d => podeAndar(bicho.col + d.dc, bicho.lin + d.dl));
    if (opcoes.length > 0 && Math.random() < 0.5) {
      const dir = opcoes[Math.floor(Math.random() * opcoes.length)];
      bicho.col += dir.dc;
      bicho.lin += dir.dl;
    }
  });

  verificarColisoes();
}

// Verifica se o jogador comeu algum alimento ou encostou em um vilão
function verificarColisoes() {
  if (!estado.jogando) return;

  // 1. Verifica encontro com os bichinhos dos alimentos
  for (let i = estado.bichosAlimentos.length - 1; i >= 0; i--) {
    const item = estado.bichosAlimentos[i];
    if (item.col === estado.jogador.col && item.lin === estado.jogador.lin) {
      estado.bichosAlimentos.splice(i, 1);

      if (item.certo) {
        estado.pontos += 10;
        mostrarFeedback(`✅ ${item.nome}: ${item.motivo}`, "acerto");
      } else {
        estado.vidas--;
        mostrarFeedback(`❌ Ops! ${item.nome}: ${item.motivo}`, "erro");
      }

      atualizarPlacar();

      if (estado.vidas <= 0) {
        encerrarJogo(false);
        return;
      }

      // Verifica se comeu todos os alimentos certos da rodada
      const faltamCertos = estado.bichosAlimentos.filter(b => b.certo).length;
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

  // 2. Verifica encontro com bicho-vilão (excesso de açúcar/gordura)
  const agora = Date.now();
  if (agora > estado.invulneravelAte) {
    const bateuVilao = estado.viloes.some(v => v.col === estado.jogador.col && v.lin === estado.jogador.lin);
    if (bateuVilao) {
      estado.vidas--;
      estado.invulneravelAte = agora + 1500; // 1,5 segundo de proteção após perder vida
      mostrarFeedback("⚠️ Cuidado! Você encostou no Monstro do Excesso de Açúcar e perdeu 1 vida!", "erro");
      atualizarPlacar();

      if (estado.vidas <= 0) {
        encerrarJogo(false);
      }
    }
  }
}

// Desenha o labirinto, os bichinhos e o comilão na tela
function desenhar() {
  const estilos = getComputedStyle(document.body);
  const corPiso = estilos.getPropertyValue("--cor-piso-labirinto").trim();
  const corParede = estilos.getPropertyValue("--cor-parede-labirinto").trim();
  const corBordaParede = estilos.getPropertyValue("--cor-parede-borda").trim();

  pincel.clearRect(0, 0, tela.width, tela.height);

  // Desenha o piso e as barracas da feira (paredes)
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

  // Desenha os bichinhos dos alimentos com patinhas
  estado.bichosAlimentos.forEach(item => {
    const cx = item.col * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;
    const cy = item.lin * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;

    // Desenha pezinho simples para parecer um bichinho vivo
    pincel.fillStyle = "#64748b";
    pincel.fillRect(cx - 8, cy + 12, 5, 4);
    pincel.fillRect(cx + 3, cy + 12, 5, 4);

    pincel.fillText(item.emoji, cx, cy);
  });

  // Desenha os bicho-vilões
  estado.viloes.forEach(vilao => {
    const cx = vilao.col * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;
    const cy = vilao.lin * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;
    pincel.fillText(vilao.emoji, cx, cy);
  });

  // Desenha o jogador (Comilão Amarelo)
  const jx = estado.jogador.col * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;
  const jy = estado.jogador.lin * TAMANHO_BLOCO + TAMANHO_BLOCO / 2;

  // Pisca levemente se estiver invulnerável após levar dano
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

  // Olho do comilão
  pincel.fillStyle = "#1e293b";
  pincel.beginPath();
  pincel.arc(jx + 2, jy - 7, 2.5, 0, 2 * Math.PI);
  pincel.fill();

  pincel.globalAlpha = 1;
}

// Loop principal do jogo
function cicloDoJogo(agora) {
  if (!estado.jogando) return;

  atualizarViloes(agora);
  atualizarBichosAlimentos(agora);
  desenhar();

  estado.idAnimacao = requestAnimationFrame(cicloDoJogo);
}

// Controles do teclado (Setas e WASD)
window.addEventListener("keydown", (evento) => {
  const tecla = evento.key.toLowerCase();
  if (["arrowup", "w"].includes(tecla)) {
    evento.preventDefault();
    moverJogador("cima");
  } else if (["arrowdown", "s"].includes(tecla)) {
    evento.preventDefault();
    moverJogador("baixo");
  } else if (["arrowleft", "a"].includes(tecla)) {
    evento.preventDefault();
    moverJogador("esquerda");
  } else if (["arrowright", "d"].includes(tecla)) {
    evento.preventDefault();
    moverJogador("direita");
  }
});

// Controles pelos botões na tela (celular/tablet)
botoesDirecionais.forEach(botao => {
  botao.addEventListener("click", () => {
    const dir = botao.getAttribute("data-dir");
    moverJogador(dir);
    desenhar();
  });
});

// Alternar tema claro e escuro manualmente
function aplicarTema(tema) {
  if (tema === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  desenhar();
}

btnTema.addEventListener("click", () => {
  const escuroAtivo = document.documentElement.getAttribute("data-theme") === "dark";
  aplicarTema(escuroAtivo ? "light" : "dark");
});

btnIniciar.addEventListener("click", iniciarJogo);
btnReiniciar.addEventListener("click", iniciarJogo);

// ==========================================================
// CONTRATO DE COMUNICAÇÃO COM O PORTAL ESCOLAR
// ==========================================================
function avisarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && dados.theme) {
    aplicarTema(dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }
});

window.addEventListener("resize", avisarAlturaPortal);

window.addEventListener("load", () => {
  desenhar();
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  avisarAlturaPortal();
});