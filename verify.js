#!/usr/bin/env node
// Verification script for Multiply7 contract at 0xfcb20ae9a3fa95af55803b8cdab4b0643fb96d3f
// Requires: soljson-v0.1.1+commit.6ff4cd6.js in same directory or /tmp/soljson/

var fs = require('fs');
var solcPath = fs.existsSync('./soljson-v0.1.1+commit.6ff4cd6.js')
  ? './soljson-v0.1.1+commit.6ff4cd6.js'
  : '/tmp/soljson/soljson-v0.1.1+commit.6ff4cd6.js';

var solc = require(solcPath);
var compile = solc.cwrap('compileJSON', 'string', ['string', 'number']);

var SOURCE = 'contract Multiply7 { function multiply(uint input) constant returns (uint) { return input * 7; } }';
var EXPECTED = '6060604052606d8060116000396000f30060606040526000357c010000000000000000000000000000000000000000000000000000000090048063c6888fa1146037576035565b005b6046600480359060200150605c565b6040518082815260200191505060405180910390f35b60006007820290506068565b91905056';

var out = JSON.parse(compile(SOURCE, 0));
var bytecode = out.contracts.Multiply7.bytecode.toLowerCase();
var expected = EXPECTED.toLowerCase();

console.log('Source:', SOURCE);
console.log('Compiler: soljson-v0.1.1+commit.6ff4cd6.js');
console.log('Optimizer: OFF');
console.log('Compiled:', bytecode);
console.log('Expected:', expected);
console.log('Match:', bytecode === expected ? 'EXACT MATCH' : 'NO MATCH');
process.exit(bytecode === expected ? 0 : 1);
