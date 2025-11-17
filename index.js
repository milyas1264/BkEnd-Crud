const express = require("express");
const app = express();

app.use(express.json()); // body read karne ke liye

// Fake Database (Array)
let users = [
  { id: 1, name: "Ilyas", age: 52 },
  { id: 2, name: "Ali", age: 25 }
];


// =============================
// 1) GET – Sare users
// =============================
app.get("/users", (req, res) => {
  res.send(users);
});


// =============================
// 2) POST – New user add
// =============================
app.post("/users", (req, res) => {
  const newUser = req.body;

  // auto ID generate
  newUser.id = users.length + 1;

  users.push(newUser);

  res.send({
    message: "User added successfully",
    data: newUser
  });
});


// =============================
// 3) PUT – Full Update (replace)
// =============================
app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).send({ message: "User not found" });
  }

  // purana object replace
  users[index] = { id, ...req.body };

  res.send({
    message: "User fully updated (PUT)",
    data: users[index]
  });
});


// =============================
// 4) PATCH – Partial Update (aadha update)
// =============================
app.patch("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).send({ message: "User not found" });
  }

  // sirf woh fields update jo bheji hain
  users[index] = { ...users[index], ...req.body };

  res.send({
    message: "User partially updated (PATCH)",
    data: users[index]
  });
});


// =============================
// 5) DELETE – User delete
// =============================
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).send({ message: "User not found" });
  }

  users.splice(index, 1);

  res.send({
    message: "User deleted successfully"
  });
});


// =============================
// Server start
// =============================
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
