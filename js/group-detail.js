let originalGroupName = "";

function loadGroupDetail() {
  const params = new URLSearchParams(window.location.search);
  const groupId = params.get("groupId");

  const data = getData();
  const loggedInUserId = data.session;

  const group = data.groups.find(g => g.id === groupId);
  if (!group) return;

  // Save original name (for cancel)
  originalGroupName = group.name;

  // Set group name
  document.getElementById("groupNameText").innerText = group.name;
  document.getElementById("groupNameInput").value = group.name;

  // Load members
  const members = data.groupMembers
    .filter(gm => gm.groupId === groupId)
    .map(gm => data.users.find(u => u.id === gm.userId))
    .filter(Boolean);

  const memberList = document.getElementById("memberList");
  memberList.innerHTML = "";

  members.forEach(member => {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center mb-1";

    li.innerHTML = `
      <span>
        ${member.id === loggedInUserId ? "You" : member.name}
      </span>
      ${
        member.id !== loggedInUserId
          ? `<button
                onclick="removeMember('${member.id}')"
                class="text-red-500 text-sm hidden edit-only">
                Remove
             </button>`
          : ""
      }
    `;

    memberList.appendChild(li);
  });

  // Balance
  const balance = calculateMyBalance(groupId);
  const balanceText = document.getElementById("balanceText");

  if (balance > 0) {
    balanceText.innerText = `You will get ₹${balance}`;
  } else if (balance < 0) {
    balanceText.innerText = `You owe ₹${Math.abs(balance)}`;
  } else {
    balanceText.innerText = "All settled 🎉";
  }

  // Links
  document.getElementById("addExpenseLink").href =
    `add-expense.html?groupId=${groupId}`;

  document.getElementById("viewExpenseLink").href =
    `expense-detail.html?groupId=${groupId}`;


    showDeleteButtonIfCreator(group);

    const isCreator = group.createdBy === loggedInUserId
    if (!isCreator) {
  // Hide edit buttons
  document.querySelector("button[onclick='enableEditMode()']").classList.add("hidden")
  document.getElementById("saveBtn").classList.add("hidden")
  document.getElementById("cancelBtn").classList.add("hidden")

  // Hide remove member buttons
  document.querySelectorAll(".edit-only").forEach(btn =>
    btn.classList.add("hidden")
  )
}

}


// Enable edit mode 

function enableEditMode() {
  document.getElementById("groupNameText").classList.add("hidden");
  document.getElementById("groupNameInput").classList.remove("hidden");

  document.getElementById("saveBtn").classList.remove("hidden");
  document.getElementById("cancelBtn").classList.remove("hidden");

  document
    .querySelectorAll(".edit-only")
    .forEach(btn => btn.classList.remove("hidden"));
}


// Save group changes

function saveGroupChanges() {
  const params = new URLSearchParams(window.location.search);
  const groupId = params.get("groupId");

  const newName =
    document.getElementById("groupNameInput").value.trim();

  if (!newName) {
    alert("Group name cannot be empty");
    return;
  }

  const data = getData();
  const group = data.groups.find(g => g.id === groupId);
  group.name = newName;

  saveData(data);
  showToast("Group updated successfully");

  cancelEditMode();
  loadGroupDetail();
}


// Cancel edit mode

function cancelEditMode() {
  document.getElementById("groupNameInput").value = originalGroupName;

  document.getElementById("groupNameText").classList.remove("hidden");
  document.getElementById("groupNameInput").classList.add("hidden");

  document.getElementById("saveBtn").classList.add("hidden");
  document.getElementById("cancelBtn").classList.add("hidden");

  document
    .querySelectorAll(".edit-only")
    .forEach(btn => btn.classList.add("hidden"));
}

function deleteGroup() {
  const confirmDelete = confirm("Are you sure you want to delete this group?")
  if (!confirmDelete) return

  const params = new URLSearchParams(window.location.search);
  const groupId = params.get("groupId")

  const data = getData()
  const loggedInUserId = data.session

  const group = data.groups.find(g => g.id === groupId)
  if (!group) return

  // Safety check (only creator)
  if (group.createdBy !== loggedInUserId) {
    alert("Only the group creator can delete this group")
    return
  }

  // 1. Remove group
  data.groups = data.groups.filter(g => g.id !== groupId)

  // 2. Remove members
  data.groupMembers = data.groupMembers.filter(
    gm => gm.groupId !== groupId
  )

  // 3. Remove expenses
  data.expenses = data.expenses.filter(
    e => e.groupId !== groupId
  )

  saveData(data)

  alert("Group deleted successfully")
  window.location.href = "home.html"
}


