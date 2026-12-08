const EventEmitter = require('events');
const myEmitter = new EventEmitter();

// Register listeners for 'greet' and 'exit'
myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}! Welcome to Node.js Events.`);
});

myEmitter.on('exit', () => {
    console.log('Exiting the application. Goodbye!');
});

// Trigger events
myEmitter.emit('greet', 'Student');
myEmitter.emit('exit');
