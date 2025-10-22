const $containerNome = document.querySelector(".container-nome")
const $nomeUsuario = document.getElementById("nomeUsuario")
const $textoPrincipal = document.querySelector(".textoPrincipal")
const $botaoIniciarJogo = document.querySelector(".iniciar-quiz")
const $questoesContainer = document.querySelector(".container-questao")
const $respostasContainer = document.querySelector(".container-respostas")
const $textoQuestao = document.querySelector(".questao")
const $botaoProximaPergunta = document.querySelector(".proxima-pergunta")

/* evento do clique */
$botaoIniciarJogo.addEventListener("click", iniciarJogo)
$botaoProximaPergunta.addEventListener("click", displayProximaQuestao)

let perguntaAtualIndex = 0
let totalCorrect = 0
let nome = ""


/* fazer com que o botão remova o ocultar */

function iniciarJogo() {
		nome = $nomeUsuario.value.trim()
		if(nome === "") {
			alert("Por favor, digite seu nome!")
			return
  }
  	document.querySelector(".tela-inicial").classList.add("ocultar")
	document.querySelector(".container").classList.remove("ocultar")
	$questoesContainer.classList.remove("ocultar")
	$textoPrincipal.classList.add("ocultar")
	displayProximaQuestao()
}

function displayProximaQuestao() {
	resetState()

	if (perguntaAtualIndex === questao.length) {
		return finalJogo()
	}

	/* qual é a primeira pergunta */
	$textoQuestao.textContent = questao[perguntaAtualIndex].questao
	/* acessar alternativas */
	questao[perguntaAtualIndex].alternativas.forEach(alternativa => {
		const novaAlternativa = document.createElement("button")
		novaAlternativa.classList.add("button", "alternativa")
		novaAlternativa.textContent = alternativa.text
		if (alternativa.correct) {
			novaAlternativa.dataset.correct = alternativa.correct
		}
		$respostasContainer.appendChild(novaAlternativa)

		novaAlternativa.addEventListener("click", selecaoAlternativa)
	})
}

function resetState() {
		while($respostasContainer.firstChild) {
		$respostasContainer.removeChild($respostasContainer.firstChild) 
	}

	/* resetar body e remover botão próxima pergunta */
	document.body.removeAttribute("class")
	$botaoProximaPergunta.classList.add("ocultar")
}


/* classes correto ou incorreto */
function selecaoAlternativa(event) {
	const alternativaClicada = event.target

	if (alternativaClicada.dataset.correct) {
		document.body.classList.add("correct")
		totalCorrect++
	} else {
		document.body.classList.add("incorrect")
	}

	document.querySelectorAll(".alternativa").forEach(button => {
		if (button.dataset.correct) {
			button.classList.add("correct")
		} else {
			button.classList.add("incorrect")
		}

		button.disabled = true
	})

	$botaoProximaPergunta.classList.remove("ocultar")
	perguntaAtualIndex++
}

function finalJogo() {
  const totalQuestions = questao.length
  const performance = Math.floor(totalCorrect * 100 / totalQuestions)
  const erros = totalQuestions - totalCorrect


  let message = ""

  switch (true) {
    case (performance >= 80):
      message = "Excelente :)!"
      break
    case (performance >= 50):
      message = "Bom desempenho"
      break
    default:
      message = "Pode melhorar :("
  }

  $questoesContainer.innerHTML = 
  `
    <p class="mensagem-final">
    Parabéns, ${nome}! 🎉<br>
    Você acertou <strong>${totalCorrect}</strong> de ${totalQuestions} questões.<br>
    Erros: <strong>${erros}</strong>.<br>
    <span>Resultado: ${message}</span>
    </p>

	<canvas id="resultadoGrafico" width="300" height="300"></canvas>


    <button 
      onclick=window.location.reload() 
      class="button"
    >
      Refazer teste
    </button>
  `

  /* Gera o grafico */

const canvas = document.getElementById("resultadoGrafico")
if (!canvas) return; // se não existir, sai

    const ctx = canvas.getContext("2d");

    // Cria o gráfico
    new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Erros", "Acertos"],
            datasets: [{
                data: [erros, totalCorrect],
                backgroundColor: ["rgb(255, 99, 132)", "rgb(54, 162, 235)"],
                hoverOffset: 6
            }]
        },
        options: {
            animation: {
                animateRotate: true,
                animateScale: false,
                duration: 800,
                easing: "easeOutCubic"
            },
            plugins: {
                legend: { position: "bottom" },
                title: { display: true, text: "Desempenho Final" }
            }
        }
    });
}
  




const questao = [
	{
		questao: "1. Qual das alternativas representa uma estrutura básica de um documento HTML5?", alternativas: [
			{ text: "<html><head><meta></head><footer></footer></html>", correct: false },
			{ text: "<html><body><div></div></body></html>", correct: false },
			{ text: "<!DOCTYPE html><html><head><title></title></head><body></body></html>", correct: true },
			{ text: "<DOCTYPE html><html><title></title><body></body></html>", correct: false },
		]
	},
	{
		questao: "2. Qual propriedade CSS é utilizada para alterar a cor do texto?", alternativas: [
			{ text: "<background-color>", correct: false },
			{ text: "<font-size>", correct: false },
			{ text: "<font-weight>", correct: false },
			{ text: "<color>", correct: true },
		]
	},
	{
		questao: "3. Em uma página HTML, para que é utilizada a tag: <a></a>", alternativas: [
			{ text: "<Inserção da imagem>", correct: false },
			{ text: "<Inserção de link>", correct: true },
			{ text: "<Definição de parágrafo>", correct: false },
			{ text: "<Definição de título>", correct: false },
		]
	},
	{
		questao: "4. HTML e CSS podem ser utilizados em conjunto. Qual a responsabilidade dos códigos CSS para uma aplicação web?", alternativas: [
			{ text: "<O código CSS é responsável por prover o conteúdo de aplicação>", correct: false },
			{ text: "<O código CSS é responsável por processar os dados no lado do servidor>", correct: false },
			{ text: "<O código CSS irá fazer chamadas assíncronas para o servidor>", correct: false },
			{ text: "<O código CSS irá cuidar da formatação visual do conteúdo apresentado>", correct: true },
		]
	},
	{
		questao: "5. O que é uma função em Javascript?", alternativas: [
			{ text: "<Um tipo de variável para armazenar texto>", correct: false },
			{ text: "<Um conjunto de instruções executadas quando chamadas>", correct: true },
			{ text: "<Um evento do navegador>", correct: false },
			{ text: "<Uma biblioteca externa>", correct: false },
		]
	},
	{
		questao: "6. O Php é utilizado principalmente para:", alternativas: [
			{ text: "<Criar o design visual do site>", correct: false },
			{ text: "<Programar a interação e processamento no lado do servidor>", correct: true },
			{ text: "<Cuidar da estruturação e apresentar o conteúdo da página web>", correct: false },
			{ text: "<Tornar as páginas web interativas e dinâmicas>", correct: false },
		]
	},
	{
		questao: "7. Qual propriedade define a cor de fundo de um elemento?", alternativas: [
			{ text: "<background-color>", correct: true },
			{ text: "<color>", correct: false },
			{ text: "<border-color>", correct: false },
			{ text: "<text-color>", correct: false },
		]
	},
	{
		questao: "8. O que faz a propriedade display: none, em CSS?", alternativas: [
			{ text: "<Deixa o elemento transparente>", correct: false },
			{ text: "<Move o elemento para trás do outro>", correct: false },
			{ text: "<Diminui o tamanho da fonte>", correct: false },
			{ text: "<Oculta o elemento da página, sem ocupar espaço>", correct: true },
		]
	},
	{
		questao: "9: Qual é o operador usado para comparar igualdade de valor e tipo em Javascript?", alternativas: [
			{ text: "<==>", correct: false },
			{ text: "<===>", correct: true },
			{ text: "<!=>", correct: false },
			{ text: "<++>", correct: false },
		]
	},
	{
		questao: "10: Qual tag é usada para exibir um conteúdo de gráfico desenhado com códigos?", alternativas: [
			{ text: "<image>", correct: false },
			{ text: "<svg>", correct: false },
			{ text: "<canvas>", correct: true },
			{ text: "<graphic>", correct: false },
		]
	},
	{
		questao: "11: Qual palavra-chave é usada para parar um laço for antes do final?", alternativas: [
			{ text: "<break>", correct: true },
			{ text: "<stop>", correct: false },
			{ text: "<end>", correct: false },
			{ text: "<exit>", correct: false },
		]
	},
	{
		questao: "12: Qual é a diferença entre padding e margin?", alternativas: [
			{ text: "<padding é o espaço interno, margin é o espaço externo>", correct: true },
			{ text: "<margin é o espaço interno, padding é o espaço externo>", correct: false },
			{ text: "<Ambos fazem o mesmo>", correct: false },
			{ text: "<Nenhuma controla o espaçamento>", correct: false },
		]
	},
	{
		questao: "13: Qual é a forma correta de comentar uma linha em Javascript?", alternativas: [
			{ text: "<# comentário>", correct: false },
			{ text: "<! comentário>", correct: false },
			{ text: "<// comentário>", correct: true },
			{ text: "<$ comentário>", correct: false },
		]
	},
	{
		questao: "14: O que faz o método alert() em Javascript?", alternativas: [
			{ text: "<Cria uma variável>", correct: false },
			{ text: "<Adiciona um elemento na página>", correct: false },
			{ text: "<Recarrega o site>", correct: false },
			{ text: "<Exibe uma janela de aviso ao usuário>", correct: true },
		]
	},
	{
		questao: "15: Qual comando encerra a execução de um script em Php imediatamente?", alternativas: [
			{ text: "<break>", correct: false },
			{ text: "<exit>", correct: true },
			{ text: "<stop>", correct: false },
			{ text: "<cancel>", correct: false },
		]
	},
]
