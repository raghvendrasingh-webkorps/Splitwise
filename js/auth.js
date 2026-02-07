// Authentication

function isStrongPassword(pwd) {
  return /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(pwd);
}

function signup() {

  const name = document.getElementById("name").value;
  const email = document.getElementById("emailSignup").value;
  const password = document.getElementById("passwordSignup").value;

  if (!isStrongPassword(password)) {
    alert("Weak password");
    return;
  }

  const data = getData();

  if (data.users.find(u => u.email === email)) {
    alert("Email already exists");
    return;
  }

  data.users.push({
    id: generateId("user"),
    name,
    email,
    password
  });

  saveData(data);
  showToast("Signup successful");
  window.location.href = 'index.html';
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const data = getData();
  const user = data.users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    showToast("Invalid credentials", "error");
    return;
  }

  data.session = user.id;
  saveData(data);
  window.location.href = "home.html";
}

