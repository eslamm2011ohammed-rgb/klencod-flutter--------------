let scouts = JSON.parse(localStorage.getItem("souqAljumaaScouts")) || [
  { id: 1, name: "أحمد محمد الليبي", code: "101", patrol: "طليعة الصقور", rank: "عريف طليعة", present: true, paid: true },
  { id: 2, name: "سالم علي طرابلسي", code: "102", patrol: "طليعة النمور", rank: "أول", present: false, paid: false }
];

document.getElementById("todayDate").textContent = new Date().toLocaleDateString("ar-LY");

function saveData() {
  localStorage.setItem("souqAljumaaScouts", JSON.stringify(scouts));
}

function switchLoginMode(mode) {
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach(b => b.classList.remove("active"));
  document.getElementById("loginError").textContent = "";

  if (mode === "admin") {
    buttons[0].classList.add("active");
    document.getElementById("adminLoginForm").classList.remove("hidden");
    document.getElementById("memberLoginForm").classList.add("hidden");
  } else {
    buttons[1].classList.add("active");
    document.getElementById("adminLoginForm").classList.add("hidden");
    document.getElementById("memberLoginForm").classList.remove("hidden");
  }
}

function loginAdmin() {
  const user = document.getElementById("adminUser").value.trim();
  const pass = document.getElementById("adminPass").value.trim();

  if (user === "admin" && pass === "2023") {
    showScreen("adminScreen");
    renderAll();
  } else {
    document.getElementById("loginError").textContent = "بيانات الدخول غير صحيحة (جرب admin و 2023)";
  }
}

function loginMember() {
  const code = document.getElementById("scoutCodeInput").value.trim();
  const scout = scouts.find(s => s.code === code);

  if (!scout) {
    document.getElementById("loginError").textContent = "لم يتم العثور على كشاف بهذا الرقم (جرب 101)";
    return;
  }

  document.getElementById("memberProfile").innerHTML = `
    <h3>بطاقة الكشاف</h3>
    <div class="profile-row"><span>الاسم:</span><strong>${scout.name}</strong></div>
    <div class="profile-row"><span>رقم القيد:</span><strong>${scout.code}</strong></div>
    <div class="profile-row"><span>الطليعة:</span><strong>${scout.patrol}</strong></div>
    <div class="profile-row"><span>الرتبة:</span><strong>${scout.rank}</strong></div>
    <div class="profile-row">
      <span>حضور اليوم:</span>
      <strong style="color:${scout.present ? '#22c55e' : '#ef4444'}">${scout.present ? 'حاضر' : 'غائب'}</strong>
    </div>
    <div class="profile-row">
      <span>الاشتراك الشهري:</span>
      <strong style="color:${scout.paid ? '#22c55e' : '#ef4444'}">${scout.paid ? 'مدفوع' : 'غير مدفوع'}</strong>
    </div>
  `;
  showScreen("memberScreen");
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

function logout() {
  document.getElementById("adminUser").value = "";
  document.getElementById("adminPass").value = "";
  document.getElementById("scoutCodeInput").value = "";
  document.getElementById("loginError").textContent = "";
  showScreen("loginScreen");
}

function showTab(tabId, btn) {
  document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");
  btn.classList.add("active");
}

function addScout() {
  const name = document.getElementById("sName").value.trim();
  const code = document.getElementById("sCode").value.trim();
  const patrol = document.getElementById("sPatrol").value;
  const rank = document.getElementById("sRank").value;

  if (!name || !code) return alert("يرجى إدخال اسم الكشاف ورقم القيد");
  if (scouts.some(s => s.code === code)) return alert("رقم القيد مسجل مسبقاً");

  scouts.push({ id: Date.now(), name, code, patrol, rank, present: false, paid: false });
  document.getElementById("sName").value = "";
  document.getElementById("sCode").value = "";
  saveData();
  renderAll();
}

function deleteScout(id) {
  if (!confirm("هل تريد حذف هذا الكشاف؟")) return;
  scouts = scouts.filter(s => s.id !== id);
  saveData();
  renderAll();
}

function toggleAttendance(id) {
  const scout = scouts.find(s => s.id === id);
  if (scout) scout.present = !scout.present;
  saveData();
  renderAll();
}

function toggleFee(id) {
  const scout = scouts.find(s => s.id === id);
  if (scout) scout.paid = !scout.paid;
  saveData();
  renderAll();
}

function renderAll() {
  const search = document.getElementById("searchInput").value.trim();
  const filtered = scouts.filter(s => s.name.includes(search) || s.code.includes(search));

  document.getElementById("statTotal").textContent = scouts.length;
  document.getElementById("statPresent").textContent = scouts.filter(s => s.present).length;
  document.getElementById("statPaid").textContent = scouts.filter(s => s.paid).length;

  // قائمة الكشافة
  document.getElementById("scoutsList").innerHTML = filtered.map(s => `
    <div class="item-row">
      <div class="item-info">
        <strong>${s.name}</strong>
        <small>قيد: ${s.code} | ${s.patrol} | ${s.rank}</small>
      </div>
      <button class="badge-btn bg-red" onclick="deleteScout(${s.id})">حذف</button>
    </div>
  `).join("");

  // قائمة الحضور
  document.getElementById("attendanceList").innerHTML = scouts.map(s => `
    <div class="item-row">
      <div class="item-info">
        <strong>${s.name}</strong>
        <small>${s.patrol}</small>
      </div>
      <button class="badge-btn ${s.present ? 'bg-green' : 'bg-gray'}" onclick="toggleAttendance(${s.id})">
        ${s.present ? 'حاضر ✓' : 'غائب'}
      </button>
    </div>
  `).join("");

  // قائمة الاشتراكات
  document.getElementById("feesList").innerHTML = scouts.map(s => `
    <div class="item-row">
      <div class="item-info">
        <strong>${s.name}</strong>
        <small>قيد: ${s.code}</small>
      </div>
      <button class="badge-btn ${s.paid ? 'bg-green' : 'bg-red'}" onclick="toggleFee(${s.id})">
        ${s.paid ? 'مدفوع ✓' : 'غير مدفوع'}
      </button>
    </div>
  `).join("");
}