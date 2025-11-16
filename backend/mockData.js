const mockData = {
  sessions: [
    { id: "1", title: "Getting Started Session" },
    { id: "2", title: "Sample Travel Plan" }
  ],

  chatHistory: {
    "1": [
      { sender: "user", text: "Hi, what is this app?" },
      { sender: "bot", text: "This is a simple mock chat application." }
    ],
    "2": [
      { sender: "user", text: "Plan a trip for me" },
      { sender: "bot", text: "Sure, here is a simple plan." }
    ]
  }
};

module.exports = mockData;
