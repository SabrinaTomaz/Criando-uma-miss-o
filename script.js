const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "O que a bruxa simboliza para você?",
        alternativas: [
            {
                texto: "Uma mulher submissa às regras da sociedade",
                afirmacao: "Talvez você ainda enxergue o mundo pelos olhos de quem impõe limites."
            },
            {
                texto: "Uma mulher empoderada que desafia o patriarcado",
                afirmacao: "Você é resistência viva — não será queimada, será ouvida."
            }
        ]
    },
    {
        enunciado: "Quando alguém tenta te silenciar, o que você faz?",
        alternativas: [
            {
                texto: "Fico em silêncio para evitar conflito",
                afirmacao: "O medo ainda fala mais alto, mas ele não precisa ser eterno."
            },
            {
                texto: "Falo com mais firmeza, mesmo tremendo",
                afirmacao: "Sua voz pode tremer, mas ela é chama que se espalha."
            }
        ]
    },
    {
        enunciado: "Como você encara as feridas do passado?",
        alternativas: [
            {
                texto: "Esqueço e finjo que nunca aconteceram",
                afirmacao: "Ignorar a dor não a apaga — apenas adia sua libertação."
            },
            {
                texto: "Encaro e deixo que me ensinem algo",
                afirmacao: "Feridas não te definem, mas moldam sua coragem. Você transforma cicatriz em sabedoria"
            }
        ]
    },
    {
        enunciado: "O que significa “não ir para a fogueira” para você?",
        alternativas: [
            {
                texto: "Ser invisível para evitar julgamentos",
                afirmacao: "A invisibilidade protege, mas também aprisiona."
            },
            {
                texto: "Ser quem sou sem medo das consequências",
                afirmacao: "Você acende sua própria fogueira — e dança ao redor dela."
            }
        ]
    },
    {
        enunciado: "Quando outra mulher brilha, como você reage?",
        alternativas: [
            {
                texto: "Me sinto ameaçada ou comparada",
                afirmacao: "Você sente — e está tudo bem — mas também pode se libertar disso."
            },
            {
                texto: "Sinto orgulho e desejo que ela brilhe ainda mais",
                afirmacao: "Você entende que quando uma bruxa vence, todas nós avançamos."
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "“Você percorreu este livro como uma bruxa em meio às cinzas — agora, levante-se: o mundo precisa do seu fogo.”";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

const seletorFonte = document.getElementById("tamanho-fonte");

seletorFonte.addEventListener("change", () => {
  const valor = seletorFonte.value;
  let tamanho;

  if (valor === "pequena") {
    tamanho = "14px";
  } else if (valor === "media") {
    tamanho = "16px";
  } else if (valor === "grande") {
    tamanho = "20px";
  }

  document.querySelector(".caixa-principal").style.fontSize = tamanho;
});


mostraPergunta();