
// LOAD HOME HEADER DATA

function loadHomeData() {
  const data = getData();
  const loggedInUserId = data.session;

  const user = data.users.find(u => u.id === loggedInUserId);
  
  // Welcome text with user name
  document.getElementById("welcomeText").innerText =
    `Welcome ${user.name} 👋`;

  // Calculate totals
  let totalBalance = 0;
  
  data.groups.forEach(group => {
    const isMember = data.groupMembers.some(
      gm => gm.groupId === group.id && gm.userId === loggedInUserId
    );

    if (isMember) {
      totalBalance += calculateMyBalance(group.id);
    }
  });

  

  // Show totals
  if (totalBalance > 0) {
    document.getElementById("totalGet").innerText = `₹${totalBalance}`;
    document.getElementById("totalGive").innerText = `₹0`;
  } else if (totalBalance < 0) {
    document.getElementById("totalGive").innerText = `₹${Math.abs(totalBalance)}`;
    document.getElementById("totalGet").innerText = `₹0`;
  } else {
    document.getElementById("totalGet").innerText = `₹0`;
    document.getElementById("totalGive").innerText = `₹0`;
  }
}

// Logout

function logout() {
  const data = getData();
  data.session = null;
  saveData(data);

  showToast("Logged out successfully");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 500);
}


