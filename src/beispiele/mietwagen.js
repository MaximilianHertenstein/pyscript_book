const PRICE_PER_DAY = 40;

function calculate() {
  let days = Number(document.getElementById("js-days").value);
  let cost = rentalCarCost(days);
  document.getElementById("js-answer").innerText = "Das kostet " + cost + " €.";
}

function rentalCarCost(days) {
  if (days >= 7) {
    return days * PRICE_PER_DAY - 50;
  }
  if (days >= 3) {
    return days * PRICE_PER_DAY - 20;
  }
  return days * PRICE_PER_DAY;
}

document.getElementById("js-calculate").addEventListener("click", calculate);
