import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const calc=vm.runInNewContext(readFileSync('grading-cost.js','utf8')+';gradeComparison');
const base=calc([10000,3500,1000,0,500,9000,15000,22000]);
assert.equal(base.threshold,14737);
assert.equal(base.rows[1][1],250);
assert.equal(base.rows[0][1],-5450);
assert.equal(calc([5000,0,0,0,0,5000]).threshold,5000);
for (const fee of [0,100,225,700,9999]){
 const target=calc([5100,1750,0,250,fee]).threshold;
 const comparison=calc([5100,1750,0,250,fee,target,target-1]);
 assert.ok(comparison.rows[0][1]>=0&&comparison.rows[1][1]<0);
}
console.log('Grading break-even rounding, zero costs and scenarios passed');
