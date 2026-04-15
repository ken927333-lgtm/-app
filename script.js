const itemNameInput = document.getElementById("item-name__Input");
const amountInput = document.getElementById("amount__Input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");
const breakdown = document.getElementById("breakdown");
const total__amount = document.getElementById("total__amount");
let totalMoney = [];

btn.addEventListener("click", () => {
  const itemName = itemNameInput.value;
  const amountValue = amountInput.value;
  let total = 0;

  if (itemName === "" || amountValue === "") {
    result.textContent = "空欄があります";
  } else {
    result.textContent = "一覧";
    const amount = Number(amountValue);
    totalMoney.push(amount);
    totalMoney.forEach((money) => (total = money + total));
    const li = document.createElement("li");
    breakdown.appendChild(li);
    li.textContent = `${itemName}：${amount}円`;
    if (amount >= 1000) {
      li.classList.add("active");
    }
    total__amount.textContent = `${total}円`;
  }
  itemNameInput.value = "";
  amountInput.value = "";
});
