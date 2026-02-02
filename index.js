const express = require("express");

const app = express();
const users = [
  { id: 1, name: "Arjun", role: "student" },
  { id: 2, name: "Priyesha", role: "mentor" },
    { id: 3, name: "Karan", role: "student" },
];

app.get("/", (req, res) => {
  res.send("rani patel");
});
app.get("/route2", (req, res) => {
  res.send("Express server is running");
});
app.get("/users", (req, res) => {
  res.json(users);
});



app.listen(3000, () => {
  console.log("Server started on port 3000");
});