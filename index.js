const express = require("express");
const Todo = require("./model/todoschema");
const dbconnct = require("./dbconfig/dbconfig");
const app = express();
const port = 3000;

app.use(express.json());
dbconnct();
// GET method
app.get("/getfetch", async (req, res) => {
  try {
    let alltodo = await Todo.find({});
    return res.status(200).json({
      success: true,
      message: "All Data fetch",
      data: alltodo,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }

 });

// POST method
app.post("/hello", async (req, res) => {
  const { name, age } = req.body;
  let todo = new Todo({
    name,
    age,
  });
  await todo.save();

  res.status(201).json({
    success: true,
    message: "Hello from POST method",
    yourName: name,
    data: todo,
  });
});

app.listen(port, () => {
  console.log("Server running on port " + port);
});
