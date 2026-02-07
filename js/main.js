// Main utilities file for SplitWise app


// Initialize localStorage structure
function initStorage() {
  if (!localStorage.getItem("splitwise")) {
    localStorage.setItem(
      "splitwise",
      JSON.stringify({
        users: [],
        groups: [],
        groupMembers: [],
        expenses: [],
        settlements: [],
        session: null
      })
    );
  }
}

// Get complete data
function getData() {
  return JSON.parse(localStorage.getItem("splitwise"));
}

// Save complete data
function saveData(data) {
  localStorage.setItem("splitwise", JSON.stringify(data));
}

// Generate unique ID
function generateId(prefix) {
  return prefix + "_" + Date.now();
}

// Get logged in user
function getLoggedInUser() {
  const data = getData();
  return data.users.find(u => u.id === data.session);
}

// Redirect if not logged in
function protectPage() {
  const data = getData();
  if (!data.session) {
    window.location.href = "index.html";
  }
}

// Simple toast
function showToast(msg, type = "success") {
  const div = document.createElement("div");
  div.className = `fixed bottom-5 right-5 px-4 py-2 text-white rounded 
    ${type === "success" ? "bg-green-500" : "bg-red-500"}`;
  div.innerText = msg;

  document.body.appendChild(div);
  setTimeout(() => div.remove(), 3000);
}

// Init on every page
initStorage();

