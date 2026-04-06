const API = "http://localhost:5000";

// Modal control
function openModal() {
  document.getElementById("modal").style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Submit complaint
async function submitComplaint() {
  const data = {
    title: document.getElementById("title").value,
    category: document.getElementById("category").value,
    description: document.getElementById("description").value
  };

  await fetch(`${API}/complaint`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  closeModal();
  loadComplaints();
}

// Load + stats
async function loadComplaints() {
  const res = await fetch(`${API}/complaints`);
  const data = await res.json();

  let total = data.length;
  let pending = data.filter(c => c.status === "Pending").length;
  let resolved = data.filter(c => c.status === "Resolved").length;

  document.getElementById("total").innerText = total;
  document.getElementById("pending").innerText = pending;
  document.getElementById("resolved").innerText = resolved;

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(c => {
    list.innerHTML += `
      <div>
        <h3>${c.title}</h3>
        <p>${c.description}</p>
        <p>Status: ${c.status}</p>
        <button onclick="resolve('${c._id}')">Resolve</button>
      </div>
    `;
  });
}

// Resolve
async function resolve(id) {
  await fetch(`${API}/complaint/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "Resolved" })
  });

  loadComplaints();
}

loadComplaints();