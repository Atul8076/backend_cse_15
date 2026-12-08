const EventEmitter = require('events');

// Simulating a DOM Button element
class Button extends EventEmitter {
    constructor(label) {
        super();
        this.label = label;
    }

    click() {
        console.log(`[Action] User clicked on "${this.label}" button.`);
        this.emit('click', { target: this.label, timestamp: new Date() });
    }
}

const submitBtn = new Button('Submit');

// Adding an event listener like addEventListener('click', ...)
submitBtn.on('click', (event) => {
    console.log(`Event Handled! Target: ${event.target}, Time: ${event.timestamp.toLocaleTimeString()}`);
});

// Simulate a click
submitBtn.click();
