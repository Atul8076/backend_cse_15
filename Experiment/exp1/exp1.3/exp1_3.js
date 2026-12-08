console.log('1. Start (Synchronous)');

setTimeout(() => {
    console.log('4. setTimeout callback (Timers phase)');
}, 0);

setImmediate(() => {
    console.log('5. setImmediate callback (Check phase)');
});

process.nextTick(() => {
    console.log('3. process.nextTick callback (Microtask - runs before next phase)');
});

console.log('2. End (Synchronous)');
