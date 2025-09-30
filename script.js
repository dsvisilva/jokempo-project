const result = document.getElementById("result");
const humanScore = document.getElementById("human");
const computerScore = document.getElementById("computer");

let humanScoreNumber = 0;
let computerScoreNumber = 0;

const humanResult = document.getElementById("human-result");
const computerResult = document.getElementById("computer-result");

const playHuman = (humanChoice) => {
  console.log(humanChoice);

  const machineChoice = playMachine();

  console.log(machineChoice);

  playTheGame(humanChoice, machineChoice);
};

const playMachine = () => {
  const choices = ["rock", "paper", "scissors"];
  const randomNumber = Math.floor(Math.random() * 3);

  return choices[randomNumber];
};

const traduzir = (escolha) => {
  if (escolha === 'rock') return 'Pedra';
  if (escolha === 'paper') return 'Papel';
  if (escolha === 'scissors') return 'Tesoura';
  return escolha;
};

const playTheGame = (human, machine) => {
  humanResult.innerHTML = "Você escolheu: " + traduzir(human);
  computerResult.innerHTML = "Computador escolheu: " + traduzir(machine);

  if (human === machine) {
    result.innerHTML = "Empate";
  } else if (
    (human === "rock" && machine === "paper") ||
    (human === "paper" && machine === "scissors") ||
    (human === "scissors" && machine === "rock")
  ) {
    computerScoreNumber++;
    computerScore.innerHTML = computerScoreNumber;
    result.innerHTML = "Você perdeu";
  } else {
    humanScoreNumber++;
    humanScore.innerHTML = humanScoreNumber;
    result.innerHTML = "Você ganhou";
  }

};
