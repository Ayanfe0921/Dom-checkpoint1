const plusSvg = document.querySelectorAll(".fa-plus-circle");

const minusSvg = document.querySelectorAll(".fa-minus-circle");
const quantity = document.querySelectorAll(".quantity");

function handlePlus() {
  const index = Array.from(plusSvg).indexOf(this);

  let currentVal = parseInt(quantity[index].textContent);

  quantity[index].textContent = currentVal + 1;

  updateTotal();
}
for (let i = 0; i < plusSvg.length; i++) {
  plusSvg[i].addEventListener("click", handlePlus);
}

function handleMinus() {
  const indexs = Array.from(minusSvg).indexOf(this);

  let minusVal = parseInt(quantity[indexs].textContent);
  if (parseInt(quantity[indexs].textContent) > 0) {
    quantity[indexs].textContent = minusVal - 1;

    updateTotal();
  }
}
for (let i = 0; i < minusSvg.length; i++) {
  minusSvg[i].addEventListener("click", handleMinus);
}
//                    Update Total 

function updateTotal() {

  const prices = document.querySelectorAll(".unit-price");
  const currentQuantities = document.querySelectorAll(".quantity");
  
  const totalDisplay = document.querySelector(".total");
  let total = 0;

  for (let i = 0; i < prices.length; i++) {
    const price = parseInt(prices[i].textContent);
    const qty = parseInt(currentQuantities[i].textContent);
    
    total += price * qty;
  }

  totalDisplay.textContent = total + " $";
}

//                   Liked Btn 

const hearts = document.querySelectorAll(".fa-heart");

function handleLike() {

  if (this.style.color === "red") {
    this.style.color = "black";
  } else {
    this.style.color = "red";
  }
}

for (let i = 0; i < hearts.length; i++) {
  hearts[i].addEventListener("click", handleLike);
}

//                  Delete Btn

const deleteBtns = document.querySelectorAll(".fa-trash-alt");

function handleDelete() {

  const card = this.closest(".card-body");
  card.remove();
  
  updateTotal();
}

for (let i = 0; i < deleteBtns.length; i++) {
  deleteBtns[i].addEventListener("click", handleDelete);
}