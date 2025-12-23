// very small auth helper using localStorage
const auth = {
  usersKey: "sv_users", // array of users
  currentKey: "sv_currentUser",

  register(){
    const name = document.getElementById("regName").value.trim();
    const email = (document.getElementById("regEmail").value || "").trim().toLowerCase();
    const password = document.getElementById("regPassword").value;

    if(!name || !email || !password) { 
      alert("Please fill all fields");
       return; 
    }

    const users = JSON.parse(localStorage.getItem(this.usersKey) || "[]");

    if(users.find(u=>u.email === email)) { 
      alert("Account already exists"); 
      return; 
    }

    users.push({name,email,password});
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    alert("Registered. You can login now.");
    ui.show('login');
  },

  login(){
    const email = (document.getElementById("loginEmail").value || "").trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const users = JSON.parse(localStorage.getItem(this.usersKey) || "[]");
    const user = users.find(u=>u.email === email && u.password === password);

    if(!user) { 
      alert("Invalid credentials"); 
      return; 
    }

    localStorage.setItem(this.currentKey, JSON.stringify(user));
    // go to dashboard
    window.location.href = "dashboard.html";
  },

  reset(){
    const email = (document.getElementById("recEmail").value || "").trim().toLowerCase();
    const users = JSON.parse(localStorage.getItem(this.usersKey) || "[]");
    const user = users.find(u=>u.email === email);

    if(!user){ 
      alert("No account found"); 
      return; 
    }

    const newPass = prompt("Enter new password:");

    if(!newPass) 
      return;
    user.password = newPass;
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    alert("Password updated. Login with new password.");
    ui.show('login');
  }
};

// small UI helper
const ui = {
  show(view){
    document.getElementById("loginView").style.display = "none";
    document.getElementById("registerView").style.display = "none";
    document.getElementById("recoverView").style.display = "none";

    if(view === 'login') 
      document.getElementById("loginView").style.display = "block";
    if(view === 'register') 
      document.getElementById("registerView").style.display = "block";
    if(view === 'recover') 
      document.getElementById("recoverView").style.display = "block";
  }
};


function switchTab(type, el) {
  // hide all views
  document.getElementById('loginView').style.display = 'none';
  document.getElementById('registerView').style.display = 'none';
  document.getElementById('recoverView').style.display = 'none';

  // show selected
  if (type === 'login') document.getElementById('loginView').style.display = 'block';
  if (type === 'register') document.getElementById('registerView').style.display = 'block';
  if (type === 'recover') document.getElementById('recoverView').style.display = 'block';

  // update active tab
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  el.classList.add('active');
}

