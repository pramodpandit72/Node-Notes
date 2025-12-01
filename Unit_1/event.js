const EventEmitter = require('node:events');
const eventEmitter = new EventEmitter();

eventEmitter.on('task1', (task1) => {
    console.log('task1', task1);
});

eventEmitter.on('task2', (task2) => {
    console.log('task2', task2);
});

eventEmitter.emit('task1', 34)

// setTimeout(function() {
//     eventEmitter.emit('task2')
// }, 2000)

// setInterval(function() {
    //     eventEmitter.emit('task2')
    // }, 2000)

let int = 2000
setInterval(function() {
    eventEmitter.emit('task2', int)
    int += 2000
}, 2000)