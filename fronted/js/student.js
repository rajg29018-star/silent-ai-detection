fetch("http://localhost:5000/api/engagement", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ quiz: true, mood: true, poll: false })
});
