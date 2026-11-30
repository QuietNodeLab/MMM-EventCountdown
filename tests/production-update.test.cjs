const {test}=require("node:test"),assert=require("node:assert/strict");
const l=require('../countdown-logic.js');
test('annual birthdays roll over, calculate optional ages, and retain simultaneous leap-day celebrations',()=>{
 const data={birthdays:[{name:'Sample A',date:'2000-02-29'},{name:'Sample B',date:'02-28'}]};
 const items=l.build(data,'2030-02-28');
 assert.equal(items.length,2); assert(items.every(x=>x.daysUntil===0));
 assert.equal(items.find(x=>x.name==='Sample A').age,30);
 assert.equal(items.find(x=>x.name==='Sample B').age,null);
 assert.equal(l.build(data,'2030-03-01')[0].start,'2031-02-28');
 assert.equal(l.build(data,'2032-02-28').find(x=>x.name==='Sample A').start,'2032-02-29');
 for(const date of ['02-30','2001-02-29','01-00','2030-13-01']) assert.throws(()=>l.build({birthdays:[{name:'Sample',date}]},'2030-01-01'));
});
