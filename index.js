const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");

const app = express();
// Middleware for form-urlencoded
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/user", (req, res) => {
  const html = `
    <ul>
    ${users.map((user) => `<li>${user.first_name} ${user.last_name}</li>`).join("")}
    </ul>
    `;
  res.send(html);
});
app.get("/api/users", (req, res) => {
  res.json(users);
});

app.post("/api/users", (req, res) => {
  const { first_name, last_name, email, gender, job_title } = req.query;

  const newUser = {
    id: users.length + 1,
    first_name,
    last_name,
    email,
    gender,
    job_title,
  };

  users.push(newUser);

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), () => {
    res.status(201).json({
      message: "User created successfully",
      user: newUser,
    });
  });
});

app.patch("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const userIndex = users.findIndex((u) => u.id === id);
  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[userIndex] = {
    ...users[userIndex],
    ...req.body, // Partial update
  };

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), () => {
    res.json({
      message: "User updated successfully",
      user: users[userIndex],
    });
  });
});

/* ---------------- DELETE ---------------- */
app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const deletedUser = users.splice(index, 1);

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), () => {
    res.json({
      message: "User deleted successfully",
      user: deletedUser[0],
    });
  });
});

app.listen(8000, () => {
  console.log("Server Started");
});
