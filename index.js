const express = require("express");

const app = express();

app.use(express.json());

const users = [
  { id: 1, name: "Arjun", role: "student" },
  { id: 2, name: "Priyesha", role: "mentor" },
  { id: 3, name: "Yatri", role: "mentor" },
  { id: 4, name: "Dhruva", role: "student" },
];

app.get("/", (req, res) => {
  res.send("Hey! My name is Dhruva");
});

app.get("/route2", (req, res) => {
  res.send("Express server is running on route 2");
});

app.get("/users", (req, res) => {
  res.status(200).json(users);
});

app.get("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

app.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,  
    role: req.body.role,
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created",
    user: newUser,
  });
});

app.put("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const index = users.findIndex((u) => u.id === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = {
    id: userId,
    name: req.body.name,
    role: req.body.role,
    age: req.body.age,
  };

  res.status(200).json({
    message: "User replaced",
    user: users[index],
  });
});

app.patch("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (req.body.name) user.name = req.body.name;
  if (req.body.role) user.role = req.body.role;

  res.status(200).json({
    message: "User updated",
    user,
  });
});

app.patch("/user/:name", (req, res) => {
  const userName = req.params.name;

  const matchedUsers = users.filter((u) =>
    u.name.toLowerCase().includes(userName.toLowerCase())
  );

  if (matchedUsers.length === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  // update all matched users
  matchedUsers.forEach((user) => {
    if (req.body.name) user.name = req.body.name;
    if (req.body.role) user.role = req.body.role;
  });

  res.status(200).json({
    message: "User(s) updated",
    users: matchedUsers,
  });
});


app.delete("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const index = users.findIndex((u) => u.id === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);

  res.status(204).json({ message: "User deleted" }).end();
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
