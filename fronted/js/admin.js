fetch("http://localhost:5000/api/students")
  .then(res => res.json())
  .then(data => {
    console.log("Students:", data);
  });

