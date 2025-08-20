// ====== Khởi tạo ======
let logs = JSON.parse(localStorage.getItem("logs")) || [];

// ====== Render danh sách ======
function renderLogs() {
  const logsList = document.getElementById("logs");
  if (!logsList) return;

  logsList.innerHTML = "";

  if (logs.length === 0) {
    logsList.innerHTML = "<p style='text-align:center; color:gray;'>Chưa có lịch sử nào</p>";
    return;
  }

  logs.forEach((log, index) => {
    const li = document.createElement("li");
    li.className = "log-item";
    li.innerHTML = `
      <div class="log-text">
        <strong>${log.date}</strong> - ${log.hobby} 
        (${log.duration || 0} phút, HL: ${log.satisfaction || "?"}/5) <br>
        <em>${log.note || ""}</em>
      </div>
      <div class="log-actions">
        <button class="delete-btn" onclick="deleteLog(${index})">🗑️ Xóa</button>
      </div>
    `;
    logsList.appendChild(li);
  });
}

// ====== Thêm log ======
function addLog() {
  const date = document.getElementById("date")?.value.trim();
  const hobby = document.getElementById("hobby")?.value.trim();
  const duration = document.getElementById("duration")?.value.trim();
  const satisfaction = document.getElementById("satisfaction")?.value.trim();
  const note = document.getElementById("note")?.value.trim();

  if (!date || !hobby) {
    showError("⚠️ Vui lòng nhập Ngày và Sở thích!");
    return;
  }

  if (satisfaction && (satisfaction < 1 || satisfaction > 5)) {
    showError("⚠️ Mức độ hài lòng phải từ 1 đến 5!");
    return;
  }

  const newLog = { date, hobby, duration, satisfaction, note };
  logs.push(newLog);
  localStorage.setItem("logs", JSON.stringify(logs));

  // reset form
  ["date", "hobby", "duration", "satisfaction", "note"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  renderLogs();
}

// ====== Xóa từng log ======
function deleteLog(index) {
  if (confirm("Bạn có chắc muốn xóa mục này không?")) {
    logs.splice(index, 1);
    localStorage.setItem("logs", JSON.stringify(logs));
    renderLogs();
  }
}

// ====== Xóa tất cả ======
function clearLogs() {
  if (confirm("Bạn có chắc muốn xóa toàn bộ lịch sử không?")) {
    logs = [];
    localStorage.removeItem("logs");
    renderLogs();
  }
}

// ====== Thông báo lỗi ======
function showError(msg) {
  const errorModal = document.getElementById("errorModal");
  if (!errorModal) {
    alert(msg);
    return;
  }
  document.getElementById("errorMessage").textContent = msg;
  errorModal.style.display = "block";
  setTimeout(() => {
    errorModal.style.display = "none";
  }, 2000);
}

// ====== Khi DOM sẵn sàng ======
document.addEventListener("DOMContentLoaded", () => {
  // render lần đầu
  renderLogs();

  // nút đăng xuất
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.setItem("isLoggedIn", "false");
      window.location.href = "login.html";
    });
  }

  // modal lịch sử
  const modal = document.getElementById("historyModal");
  const openBtn = document.getElementById("openHistoryBtn");
  const closeBtn = document.getElementById("closeHistoryBtn");

  if (openBtn && modal) {
    openBtn.addEventListener("click", () => {
      modal.style.display = "block";
      renderLogs();
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });
  }

  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
});
