// app navigation + init
const app = (function(){
  const currentUserKey = "sv_currentUser";

  function getCurrent(){
    const u = localStorage.getItem(currentUserKey);
    if(!u) { window.location.href = "index.html"; return null; }
    return JSON.parse(u);
  }

  // navigation with slide animation
  let lastPage = "page-dashboard";
  function nav(e, targetId){
    // update active nav button
    document.querySelectorAll(".nav-btn").forEach(b=>b.classList.remove("active"));
    if(e && e.currentTarget) e.currentTarget.classList.add("active");

    // pages
    if(targetId === lastPage) return;
    const from = document.getElementById(lastPage);
    const to = document.getElementById(targetId);
    if(!to) return;

    // animate direction: if target index > last index slide from right else from left
    const pages = Array.from(document.querySelectorAll(".page"));
    const idxFrom = pages.indexOf(from);
    const idxTo = pages.indexOf(to);

    // prepare
    pages.forEach(p=>p.classList.remove("left-out"));

    // set incoming active
    to.classList.add("active");

    // slide out previous
    if(from){
      if(idxTo > idxFrom) {
        // default slide left <- (incoming from right)
        from.classList.add("left-out"); // move out left
      } else {
        // slide out to right
        from.style.transform = "translateX(100%)";
        from.style.opacity = "0";
      }
      // remove active after delay
      setTimeout(()=> {
        if(from) {
          from.classList.remove("active");
          from.style.transform = "";
          from.style.opacity = "";
        }
      }, 420);
    }

    lastPage = targetId;
    updateHeaderFor(targetId);
  }

  function updateHeaderFor(id){
    const map = {
      "page-dashboard":["Dashboard","Overview & quick actions"],
      "page-browse":["Browse Groups","Explore & discover groups"],
      "page-mygroups":["My Groups","Groups you joined or created"],
      "page-profile":["Profile","Edit your profile"]
    };
    const t = map[id] || ["StudyVerse",""];
    document.getElementById("pageTitle").innerText = t[0];
    document.getElementById("pageSub").innerText = t[1] || "";
  }

  function logout(){
    localStorage.removeItem(currentUserKey);
    window.location.href = "index.html";
  }

  // init UI info
  function init(){
    const user = getCurrent();
    if(!user) return;
    document.getElementById("sideEmail").innerText = user.email || "";
    document.getElementById("pfName").innerText = user.name || "User";
    document.getElementById("pfEmail").innerText = user.email || "";
    document.getElementById("pfBio").innerText = user.bio || "Computer Science student passionate about collaborative learning.";
    // render groups grid
    groups.renderAll();
  }

  return { nav, logout, init };
})();

// run init on load
window.addEventListener("DOMContentLoaded", function(){
  app.init();
});

  let imageUpload = document.getElementById("imageUpload");
        let profileImage = document.getElementById("profileImage");

        imageUpload.addEventListener("change", function () {
            let file = this.files[0];
            let reader = new FileReader();

            reader.onload = function (e) {
                profileImage.src = e.target.result;
            };
            reader.readAsDataURL(file);
        });

        document.querySelector(".btn-save").addEventListener("click", function () {

            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let bio = document.getElementById("bio").value.trim();
            let field = document.getElementById("field").value.trim();
            let un = document.getElementById("un").value.trim();

            if (name === "" || email === "" || bio === "" || field === "" || un === "") {
                alert("❗ Please fill all the details");
            } else {
                alert("✔ Profile details saved");
            }

        });

        document.querySelector(".btn-password").addEventListener("click", function () {

            let oldP = document.getElementById("oldPassword").value.trim();
            let newP = document.getElementById("newPassword").value.trim();

            if (oldP === "" || newP === "") {
                alert("❗ Please fill password details");
            } else {
                alert("✔ Password changed");
            }

        });

        // TAB SWITCH
function switchTab(e) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');

  let tab = e.target.dataset.tab;
  document.querySelectorAll('.tab-box').forEach(box => box.classList.add('d-none'));
  document.getElementById("tab-" + tab).classList.remove('d-none');
}

// POPUP FUNCTIONS
function openPost() { document.getElementById('popupPost').classList.add('show'); }
function closePost() { document.getElementById('popupPost').classList.remove('show'); }

function openSchedule() { document.getElementById('popupSchedule').classList.add('show'); }
function closeSchedule() { document.getElementById('popupSchedule').classList.remove('show'); }

function openInvite() { document.getElementById('popupInvite').classList.add('show'); }
function closeInvite() { document.getElementById('popupInvite').classList.remove('show'); }

// WHEN USER CLICKS A GROUP → OPEN DETAIL PAGE
function openGroupDetail(name, desc) {
  app.nav(null, 'page-groupdetail');
  document.getElementById("groupTitle").innerText = name;
  document.getElementById("groupDesc").innerText = desc;
}

