const EventEmitter = require('events');
const radio = new EventEmitter();

radio.on('winner', (name) => {
    console.log(` Congratulations to ${name} for winning the Cricket World Cup 2026!`);
});

radio.emit('winner', 'India');