console.log('start');
console.log("Starting");

setTimeout(() => {
  console.log("Async Task");
}, 2000);

setTimeout(() => {
  console.log("Timeout");
}, 1000);

setInterval(() => {
  console.log("Interval");
}, 1000);

setImmediate(() => {
  console.log("Immediate");
});
console.log("End");