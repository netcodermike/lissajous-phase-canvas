import assert from 'node:assert/strict';
import { point, repeatPeriod } from './app.mjs';
assert.deepEqual(point(1,1,0,0),{x:0,y:0});
assert.equal(point(2,4,90,0).x,1);
assert.ok(Math.abs(point(1,1,0,Math.PI/2).y-1)<1e-12);
assert.deepEqual(point(2,3,Number.MAX_VALUE,1),point(2,3,Number.MAX_VALUE%360,1));
assert.equal(repeatPeriod(6,4),Math.PI);
assert.equal(repeatPeriod(5,3),2*Math.PI);
assert.throws(()=>repeatPeriod(5,0),RangeError);
