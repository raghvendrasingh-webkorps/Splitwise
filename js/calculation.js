// Group Balance Calculation

function calculateMyBalance(groupId) {
  const data = getData();
  const userId = data.session;
  let balance = 0;

  const expenses = data.expenses.filter(e => e.groupId === groupId);

  expenses.forEach(exp => {
    const share = exp.amount /
      data.groupMembers.filter(gm => gm.groupId === groupId).length;

    if (exp.paidBy === userId) {
      balance += exp.amount - share;
    } else {
      balance -= share;
    }
  });

  return Math.round(balance);
}


