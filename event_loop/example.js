const fs = require("fs");

// -------------------- FAKE DATABASE --------------------
const usersDB = [
  { id: 1, name: "Mahesh" },
  { id: 2, name: "Babu" },
];

// -------------------- LIBRARY STYLE --------------------
process.nextTick(() => {
  console.log("2 - process.nextTick (library scheduling)");
});

queueMicrotask(() => {
  console.log("6 - queueMicrotask (framework scheduling)");
});

// -------------------- START --------------------
console.log("1 - Server Started");

// -------------------- PROMISE + setTimeout (Simulate DB) --------------------
function getUserFromDB(userId) {
  return new Promise((resolve, reject) => {
    console.log("Connecting to DB...");

    // Simulate DB delay
    setTimeout(() => {
      const user = usersDB.find(u => u.id === userId);

      if (user) {
        resolve(user);
      } else {
        reject("User not found");
      }
    }, 1000);
  });
}

getUserFromDB(1)
  .then(user => {
    console.log("User found:", user);
  })
  .catch(err => {
    console.log("Error:", err);
  })
  .finally(() => {
    console.log("DB operation finished");
  });

  setTimeout(() => {
    console.log("setTimeout - Top Level");
  }, 0);
// -------------------- setImmediate (Top-Level) --------------------
setImmediate(() => {
  console.log("setImmediate - Top Level");
});

// -------------------- I/O CALLBACK --------------------
fs.readFile(__filename, () => {
  console.log("I/O Callback - File Read Done");
  // setTimeout inside I/O
  setTimeout(() => {
    console.log("setTimeout - Inside I/O");
  }, 0);
  // setImmediate inside I/O
  setImmediate(() => {
    console.log("setImmediate - Inside I/O");
  });

});

// -------------------- setInterval (Background Job) --------------------
const interval = setInterval(() => {
  console.log("Running background job...");
}, 3000);

// Stop interval after 7 seconds
setTimeout(() => {
  clearInterval(interval);
  console.log("Stopped background job");
}, 7000);

console.log("Server Ready");