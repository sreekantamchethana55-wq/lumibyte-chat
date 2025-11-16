const express = require("express");
const cors = require("cors");
const data = require("./mockData");

const app = express();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Lumibyte Mock Chat API is running");
});

app.get("/api/sessions", (req, res) => {
  res.json(data.sessions);
});


app.get("/api/new-chat", (req, res) => {
  const newId = Date.now().toString();

  data.sessions.push({
    id: newId,
    title: "New Chat " + newId
  });

  data.chatHistory[newId] = [
    { sender: "bot", text: "New chat started. Ask me anything!" }
  ];

  res.json({ sessionId: newId });
});


app.get("/api/session/:id", (req, res) => {
  const id = req.params.id;
  const history = data.chatHistory[id] || [];
  res.json(history);
});


app.post("/api/chat/:id", (req, res) => {
  const id = req.params.id;
  const question = req.body.question || "";

  
  if (!data.chatHistory[id]) {
    data.chatHistory[id] = [];
  }

  
  const userMessage = { sender: "user", text: question };
  data.chatHistory[id].push(userMessage);

  
  const botMessage = {
    sender: "bot",
    text: "Here is a mock structured response for: " + question,
    table: [
      { item: "Apple", price: 100, category: "Fruit" },
      { item: "Orange", price: 80, category: "Fruit" },
      { item: "Milk", price: 60, category: "Dairy" }
    ]
  };

  data.chatHistory[id].push(botMessage);

  res.json(botMessage);
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
