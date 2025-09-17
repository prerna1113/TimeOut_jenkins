const delay = 90 * 1000; // 90 seconds in milliseconds
const start = Date.now();
console.log(`Starting a ${delay/1000} second delay...`);

while (Date.now() < start + delay) {
  // Busy wait loop to block the thread
}

console.log('Delay finished.');