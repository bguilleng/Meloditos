const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');
const start = source.indexOf('  function updateUI(){');
const end = source.indexOf('  function logAttempt(', start);
assert.ok(start >= 0 && end > start);
class Element {
  constructor(tag) { this.tag = tag; this.children = []; this.textContent = ''; }
  set innerHTML(value) { assert.equal(value, '', 'Nonempty HTML must never be parsed'); this.children = []; }
  appendChild(child) { this.children.push(child); }
}
const payload = '<img src=x onerror="alert(1)">';
const table = new Element('tbody');
const context = { state: { currentLevel:1, score:0, lives:5, attemptsLeft:5, childName:payload, childAge:5,
  logs:Array.from({length:6}, (_,i)=>({name:payload,level:i,target:['A','B'],played:'<b>C</b>',result:'<script>x</script>'})) },
  recentTableBody:table, document:{createElement:tag=>new Element(tag),getElementById:()=>new Element('div')},
  starTemplate:{content:{cloneNode:()=>new Element('star')}} };
for (const key of ['levelLabel','scoreLabel','livesLabel','attemptsLabel','attemptCounter','displayName','displayAge']) context[key]=new Element('span');
vm.runInNewContext(source.slice(start,end)+'\nupdateUI();', context);
assert.equal(table.children.length,5);
assert.equal(table.children[0].children[1].textContent,'5');
assert.equal(table.children[4].children[1].textContent,'1');
for(const row of table.children) {
 assert.equal(row.children.length,5);
 assert.equal(row.children[0].textContent,payload);
 assert.equal(row.children[2].textContent,'A-B');
 assert.equal(row.children[3].textContent,'<b>C</b>');
 assert.equal(row.children[4].textContent,'<script>x</script>');
}
console.log('PASS: untrusted values stay text; latest five rows preserve order and targets');
