let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
  const desc = document.getElementById("desc").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  if (desc === "" || amount === 0) {
    alert("Enter valid data");
    return;
  }

  transactions.push({ desc, amount, category });
  saveData();

  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";
}

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
  updateUI();
}

function updateUI() {
  const list = document.getElementById("list");
  const balanceEl = document.getElementById("balance");
  const summaryEl = document.getElementById("summary");

  list.innerHTML = "";
  summaryEl.innerHTML = "";

  let balance = 0;
  let summary = {};

  transactions.forEach((t, index) => {
    balance += t.amount;

    // transaction list
    const li = document.createElement("li");
    li.classList.add(t.amount > 0 ? "income" : "expense");

    li.innerHTML = `${t.desc} (${t.category}) ₹${t.amount}`;

    const btn = document.createElement("button");
    btn.innerText = "❌";

    btn.onclick = function () {
      transactions.splice(index, 1);
      saveData();
    };

    li.appendChild(btn);
    list.appendChild(li);

    // summary calculation
    if (!summary[t.category]) {
      summary[t.category] = 0;
    }
    summary[t.category] += t.amount;
  });

  balanceEl.innerText = balance;

  // show summary
  for (let cat in summary) {
    const li = document.createElement("li");
    li.innerText = `${cat}: ₹${summary[cat]}`;
    summaryEl.appendChild(li);
  }
}

updateUI();