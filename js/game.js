// Bài tập 19 - Memory Card Flip Game
// MSSV: 231A371348
// Chức năng: shuffle cards, flip/check match, đếm lượt click, reset game.

document.addEventListener("DOMContentLoaded", function () {
  const board = document.getElementById("gameBoard");
  const cards = Array.from(document.querySelectorAll(".memory-card"));
  const moveCount = document.getElementById("moveCount");
  const matchCount = document.getElementById("matchCount");
  const message = document.getElementById("message");
  const resetButtons = document.querySelectorAll(".reset-game");
  const winBox = document.getElementById("winBox");
  const winText = document.getElementById("winText");

  let firstCard = null;
  let secondCard = null;
  let lockBoard = false;
  let moves = 0;
  let matchedPairs = 0;
  const totalPairs = 4;

  function shuffleCards() {
    const shuffledCards = cards.slice();

    for (let i = shuffledCards.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      const temp = shuffledCards[i];
      shuffledCards[i] = shuffledCards[randomIndex];
      shuffledCards[randomIndex] = temp;
    }

    shuffledCards.forEach(function (card) {
      board.appendChild(card);
    });
  }

  function updateStats() {
    moveCount.textContent = moves;
    matchCount.textContent = matchedPairs + "/" + totalPairs;
  }

  function clearSelection() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
  }

  function handleCardClick(event) {
    const currentCard = event.currentTarget;

    if (lockBoard) return;
    if (currentCard.classList.contains("is-flipped")) return;
    if (currentCard.classList.contains("is-matched")) return;

    moves++;
    updateStats();

    currentCard.classList.add("is-flipped");
    currentCard.setAttribute("aria-label", "Thẻ đang mở");

    if (firstCard === null) {
      firstCard = currentCard;
      message.textContent = "Hãy chọn thêm 1 thẻ nữa.";
      return;
    }

    secondCard = currentCard;
    lockBoard = true;

    const firstValue = firstCard.getAttribute("data-card");
    const secondValue = secondCard.getAttribute("data-card");

    if (firstValue === secondValue) {
      firstCard.classList.add("is-matched");
      secondCard.classList.add("is-matched");
      firstCard.setAttribute("aria-label", "Thẻ đã ghép đúng");
      secondCard.setAttribute("aria-label", "Thẻ đã ghép đúng");

      matchedPairs++;
      updateStats();

      if (matchedPairs === totalPairs) {
        message.textContent = "Chúc mừng! Bạn đã ghép đúng tất cả các cặp.";
        winText.textContent = "Bạn đã hoàn thành trò chơi sau " + moves + " lượt click.";
        winBox.classList.add("show");
      } else {
        message.textContent = "Đúng rồi! Hãy tiếp tục tìm các cặp còn lại.";
      }

      clearSelection();
    } else {
      message.textContent = "Chưa đúng, 2 thẻ sẽ tự úp lại.";
      setTimeout(function () {
        firstCard.classList.remove("is-flipped");
        secondCard.classList.remove("is-flipped");
        firstCard.setAttribute("aria-label", "Thẻ úp");
        secondCard.setAttribute("aria-label", "Thẻ úp");
        message.textContent = "Hãy click vào 2 thẻ để tìm cặp giống nhau.";
        clearSelection();
      }, 850);
    }
  }

  function resetGame() {
    moves = 0;
    matchedPairs = 0;
    lockBoard = false;
    firstCard = null;
    secondCard = null;

    cards.forEach(function (card) {
      card.classList.remove("is-flipped", "is-matched");
      card.setAttribute("aria-label", "Thẻ úp");
    });

    shuffleCards();
    updateStats();
    message.textContent = "Hãy click vào 2 thẻ để tìm cặp giống nhau.";
    winBox.classList.remove("show");
  }

  cards.forEach(function (card) {
    card.addEventListener("click", handleCardClick);
  });

  resetButtons.forEach(function (button) {
    button.addEventListener("click", resetGame);
  });

  resetGame();
});
