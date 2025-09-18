document.getElementById("hello").textContent = "Hello from Static Client";

// 同一ドメインの /api を叩く（App Platformのルーティングで server に届く）
fetch("/api/hello")
  .then(r => r.json())
  .then(d => { document.getElementById("hello").textContent = d.message; })
  .catch(() => { /* 無視 */ });

  