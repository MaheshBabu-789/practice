const fs = require("fs");

console.log("1 - Start");

// ------------------- MICROTASKS -------------------

process.nextTick(() => {
  console.log("2 - process.nextTick");
});

Promise.resolve()
  .then(() => {
    console.log("3 - Promise.then");
    return Promise.reject("Error");
  })
  .catch(() => {
    console.log("4 - Promise.catch");
  })
  .finally(() => {
    console.log("5 - Promise.finally");
  });

queueMicrotask(() => {
  console.log("6 - queueMicrotask");
});

// ------------------- MACROTASKS -------------------

setTimeout(() => {
  console.log("7 - setTimeout");
}, 0);

setInterval(() => {
  console.log("8 - setInterval");
}, 1000);

setImmediate(() => {
  console.log("9 - setImmediate");
});

fs.readFile(__filename, () => {
  console.log("10 - I/O Callback");
});

console.log("11 - End");