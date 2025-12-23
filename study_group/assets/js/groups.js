// groups logic (simple localStorage-based)
const groupsKey = "sv_groups"; // array of groups
const postsPrefix = "sv_posts_";
const messagesKey = "sv_messages"; // map gid -> array

const groups = (function(){
  function _get(){
    return JSON.parse(localStorage.getItem(groupsKey) || "[]");
  }
  function _set(arr){
    localStorage.setItem(groupsKey, JSON.stringify(arr));
  }

  function createFromModal(){
    const name = document.getElementById("g_name").value.trim();
    const subject = document.getElementById("g_subject").value.trim();
    const desc = document.getElementById("g_desc").value.trim();
    const tags = (document.getElementById("g_tags").value || "").split(",").map(s=>s.trim()).filter(Boolean);
    const max = parseInt(document.getElementById("g_max").value || "12", 10);
    if(!name){ alert("Enter a group name"); return; }
    const arr = _get();
    const id = "g_"+Date.now();
    arr.unshift({id, name, subject, desc, tags, max, members:[]});
    _set(arr);
    document.getElementById('createGroupModal').classList.remove('show');
    renderAll();
  }

  function createDemo() {
  // 1. CLEAR existing groups before adding demo groups
  const arr = [];

  // 2. ADD demo groups only once
  arr.push(
    {id:"g_demo1",name:"Math Revision Squad",subject:"Math",desc:"Prepare for midterms",tags:["Math","Exam"],max:20,members:[]},
    {id:"g_demo2",name:"Web Dev Beginners",subject:"Web",desc:"HTML, CSS basics",tags:["Web","HTML"],max:25,members:[]}
  );

  _set(arr);
  renderAll();
}


  // render dashboard groups
  function renderAll(){
    renderDashboard();
    renderBrowse();
    renderMyGroups();
    updateStats();
  }

  function renderDashboard(){
    const el = document.getElementById("groupsGrid");
    el.innerHTML = "";
    const arr = _get();
    if(arr.length === 0){
      el.innerHTML = '<div class="text-muted">No groups yet. Create a group to get started.</div>';
      return;
    }
    arr.forEach(g=>{
      const card = document.createElement("div");
      card.className = "group-card";
      card.innerHTML = `<h6>${escapeHtml(g.name)}</h6>
        <p class="text-muted small mb-2">${escapeHtml(g.desc)}</p>
        <div class="mb-2">${(g.tags||[]).map(t=>`<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
        <div class="d-flex justify-content-between align-items-center">
          <small class="text-muted">${g.members.length}/${g.max}</small>
          <div>
            <button class="btn btn-sm btn-outline-primary me-2" onclick="groups.join('${g.id}',event)">Join</button>
            <button class="btn btn-sm btn-primary" onclick="groups.open('${g.id}')">Open</button>
          </div>
        </div>`;
      el.appendChild(card);
    });
  }

  function renderBrowse(){
    const q = (document.getElementById("browseSearch")?.value || "").toLowerCase();
    const el = document.getElementById("browseGrid");
    el.innerHTML = "";
    const arr = _get().filter(g=> {
      if(!q) return true;
      return g.name.toLowerCase().includes(q) || g.subject.toLowerCase().includes(q) || (g.tags||[]).join(" ").toLowerCase().includes(q);
    });
    if(arr.length === 0) { el.innerHTML = "<div class='text-muted'>No groups found</div>"; return; }
    arr.forEach(g=>{
      const card = document.createElement("div");
      card.className = "group-card";
      card.innerHTML = `<h6>${escapeHtml(g.name)}</h6>
        <p class="text-muted small mb-2">${escapeHtml(g.desc)}</p>
        <div class="mb-2">${(g.tags||[]).map(t=>`<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
        <div class="d-flex justify-content-between align-items-center">
          <small class="text-muted">${g.members.length}/${g.max}</small>
          <div>
            <button class="btn btn-sm btn-outline-primary me-2" onclick="groups.join('${g.id}',event)">Join</button>
            <button class="btn btn-sm btn-primary" onclick="groups.open('${g.id}')">Open</button>
          </div>
        </div>`;
      el.appendChild(card);
    });
  }

  function renderMyGroups(){
    const el = document.getElementById("myGroupsGrid");
    el.innerHTML = "";
    const arr = _get().filter(g=> (g.members||[]).includes(getCurrentEmail()) );
    if(arr.length === 0){ el.innerHTML = "<div class='text-muted'>You haven't joined any groups yet</div>"; return; }
    arr.forEach(g=>{
      const card = document.createElement("div");
      card.className = "group-card";
      card.innerHTML = `<h6>${escapeHtml(g.name)}</h6>
        <p class="text-muted small mb-2">${escapeHtml(g.subject)}</p>
        <div class="d-flex justify-content-between">
          <small>${g.members.length}/${g.max}</small>
          <button class="btn btn-sm btn-primary" onclick="groups.open('${g.id}')">Open</button>
        </div>`;
      el.appendChild(card);
    });
  }

  function join(gid, ev){
    ev && ev.stopPropagation();
    const arr = _get();
    const g = arr.find(x=>x.id===gid);
    if(!g) return;
    const email = getCurrentEmail();
    if(!email) return;
    if(g.members.includes(email)){ alert("Already a member"); return; }
    if(g.members.length >= g.max){ alert("Group full"); return; }
    g.members.push(email);
    _set(arr);
    renderAll();
    alert("Joined group ✔");
  }

  function open(gid){
    // simple open: show alert with details (you can expand)
    const arr = _get();
    const g = arr.find(x=>x.id===gid);
    if(!g) return;
    alert(`${g.name}\n\n${g.desc}\n\nMembers: ${g.members.length}/${g.max}`);
  }

  function updateStats(){
    const arr = _get();
    document.getElementById("statGroups").innerText = arr.length;
    const msgs = JSON.parse(localStorage.getItem(messagesKey) || "{}");
    let totalMsgs = 0;
    Object.values(msgs).forEach(a=> totalMsgs += (a.length || 0) );
    document.getElementById("statMessages").innerText = totalMsgs;
    const resources = JSON.parse(localStorage.getItem("sv_resources") || "[]");
    document.getElementById("statFiles").innerText = resources.length;
    const sessions = JSON.parse(localStorage.getItem("sv_sessions") || "[]");
    document.getElementById("statSessions").innerText = sessions.length;
  }

  function renderAll(){
    renderDashboard();
    renderBrowse();
    renderMyGroups();
    updateStats();
  }

  // helper to escape
  function escapeHtml(s){ return (s||"").replace(/[&<>"'`]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'}[m])); }
  function getCurrentEmail(){
    const u = JSON.parse(localStorage.getItem("sv_currentUser") || "null");
    return u ? u.email : null;
  }

  return { createFromModal, createDemo, renderAll, renderBrowse, renderDashboard, renderMyGroups, join, open };
})();
