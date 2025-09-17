console.log("Starting a long task...");

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  // Simulate a long-running process
  for (let i = 1; i <= 100; i++) {
    console.log(`Step ${i}... still working`);
    await sleep(1000); // wait 1 second
  }
  console.log("Finished long task");
}

run();