setTimeout(() => {
  console.log("Timer 1");

  process.nextTick(() => {
    console.log("nextTick inside Timer 1");
  });

}, 1000);

setTimeout(() => {
  console.log("Timer 2");
}, 0);