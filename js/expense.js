// Expense Details Logic


// Add expense 

function addExpense() {
  // Get groupId from URL
  const params = new URLSearchParams(window.location.search);
  const groupId = params.get("groupId");

  // Get input values
  const title = document.getElementById("title").value.trim();
  const amount = Number(document.getElementById("amount").value);

  // Basic validation
  if (!title || amount <= 0) {
    alert("Please enter valid expense details");
    return;
  }

  const data = getData();
  const paidBy = data.session; // logged-in user

  // Get all members of this group
  const members = data.groupMembers
    .filter(gm => gm.groupId === groupId)
    .map(gm => gm.userId);

  if (members.length === 0) {
    alert("No members in this group");
    return;
  }

  // Equal split calculation
  const splitAmount = amount / members.length;

  const splits = members.map(userId => ({
    userId,
    amount: splitAmount
  }));

  // Save expense
  data.expenses.push({
    id: generateId("expense"),
    groupId,
    title,
    amount,
    paidBy,
    splits,
    createdAt: new Date().toISOString()
  });

  saveData(data);

  showToast("Expense added successfully");

  // Redirect to expense detail page
  setTimeout(() => {
    window.location.href =
      `expense-detail.html?groupId=${groupId}`;
  }, 800);
}


function loadExpenses() {
  const params = new URLSearchParams(window.location.search);
  const groupId = params.get("groupId");

  const data = getData();
  const expenses = data.expenses.filter(e => e.groupId === groupId);

  const container = document.getElementById("expenseList");
  container.innerHTML = "";

  if (expenses.length === 0) {
    container.innerText = "No expenses yet";
    return;
  }

  expenses.forEach(exp => {
    const payer = data.users.find(u => u.id === exp.paidBy);

    const div = document.createElement("div");
    div.className = "border p-3 mb-3";

    div.innerHTML = `
      <p class="font-semibold">${exp.title}</p>
      <p>Amount: ₹${exp.amount}</p>
      <p>Paid by: ${payer.name}</p>
    `;

    container.appendChild(div);
  });
}
