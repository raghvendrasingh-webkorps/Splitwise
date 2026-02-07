// Load groups for home page

function loadGroups() {
  const data = getData();
  const loggedInUserId = data.session;
  const container = document.getElementById("groupList");

  if (!container) return;

  container.innerHTML = "";

  // Find groups where user is a member
  const myGroupIds = data.groupMembers
    .filter(gm => gm.userId === loggedInUserId)
    .map(gm => gm.groupId);

  const myGroups = data.groups.filter(g =>
    myGroupIds.includes(g.id)
  );

  if (myGroups.length === 0) {
    container.innerHTML =
      "<p class='text-gray-500'>No groups created yet</p>";
    return;
  }

  myGroups.forEach(group => {
    const div = document.createElement("div");
    div.className =
      "border p-3 mb-2 cursor-pointer hover:bg-gray-100 rounded";

    div.innerText = group.name;

    div.onclick = () => {
      window.location.href =
        `group-detail.html?groupId=${group.id}`;
    };

    container.appendChild(div);
  });
}

// Remove member from group

function removeMember(userId) {
  if (!confirm("Remove this member from group?")) return;

  const params = new URLSearchParams(window.location.search);
  const groupId = params.get("groupId");

  const data = getData();

  data.groupMembers = data.groupMembers.filter(
    gm => !(gm.groupId === groupId && gm.userId === userId)
  );

  saveData(data);
  loadGroupDetail();
}

// Load users for create group page

function loadUsers() {
  const data = getData();
  const loggedInUserId = data.session;
  const container = document.getElementById("userList");

  if (!container) return;

  container.innerHTML = "";

  data.users.forEach(user => {
    if (user.id === loggedInUserId) return;

    const label = document.createElement("label");
    label.className = "block mb-1 cursor-pointer";

    label.innerHTML = `
      <input type="checkbox" value="${user.id}" class="mr-2" />
      ${user.name}
    `;

    container.appendChild(label);
  });

  if (container.innerHTML === "") {
    container.innerHTML =
      "<p class='text-gray-500'>No other users found</p>";
  }

  const myGroupIds = data.groupMembers
    .filter(gm => gm.userId === loggedInUserId)
    .map(gm => gm.groupId)

  const myGroups = data.groups.filter(g =>
    myGroupIds.includes(g.id)
  )

  // Split groups
  const createdGroups = myGroups.filter(
    g => g.createdBy === loggedInUserId
  )

  const memberGroups = myGroups.filter(
    g => g.createdBy !== loggedInUserId
  )

  // Render sections
  renderGroupSection("Groups you created", createdGroups)
  renderGroupSection("Groups you are a member of", memberGroups)
};

// Create Group

function createGroup() {
  const groupName =
    document.getElementById("groupName").value.trim();

  if (!groupName) {
    alert("Please enter group name");
    return;
  }

  const data = getData();
  const loggedInUserId = data.session;

  const selectedUsers = Array.from(
    document.querySelectorAll("#userList input:checked")
  ).map(cb => cb.value);

  if (selectedUsers.length === 0) {
    alert("Please select at least one recipient");
    return;
  }

const groupId = generateId("group");
data.groups.push({
  id: groupId,
  name: groupName,
  createdBy: loggedInUserId, // ✅ REQUIRED
  createdAt: new Date().toISOString()
});

  // Add creator
  data.groupMembers.push({
    groupId,
    userId: loggedInUserId
  });

  // Add selected users
  selectedUsers.forEach(userId => {
    data.groupMembers.push({ groupId, userId });
  });

  
  saveData(data);
  showToast("Group created successfully");

  setTimeout(() => {
    window.location.href = "home.html";
  }, 500);
}


function showDeleteButtonIfCreator(group) {
  const data = getData()
  const loggedInUserId = data.session
  const deleteBtn = document.getElementById("deleteGroupBtn")

  if (!deleteBtn) return

  if (group.createdBy === loggedInUserId) {
    deleteBtn.classList.remove("hidden")
  }
}

function renderGroupSection(title, groups) {
  const container = document.getElementById("groupList");

  if (groups.length === 0) return

  const section = document.createElement("div")
  section.className = "mb-6"

  section.innerHTML = `
    <h2 class="text-xl font-semibold mb-3">${title}</h2>
  `

  groups.forEach(group => {
    const div = document.createElement("div")
    div.className =
      "bg-white p-3 mb-2 rounded shadow cursor-pointer hover:bg-gray-100"

    div.innerText = group.name

    div.onclick = () => {
      window.location.href =
        `group-detail.html?groupId=${group.id}`
    }

    section.appendChild(div)
  })

  container.appendChild(section)
}

