import test from 'node:test';
import assert from 'node:assert/strict';
import {WALK_NODES} from '../village.js';
test('every village path is reachable and has a valid return route',()=>{
 const visited=new Set(),pending=[0];
 while(pending.length){const i=pending.pop();if(visited.has(i))continue;visited.add(i);const node=WALK_NODES[i];assert.ok(node.links.length>0);assert.ok(node.x>200&&node.x<850&&node.y>330&&node.y<600);for(const next of node.links){assert.ok(WALK_NODES[next]);assert.ok(WALK_NODES[next].links.includes(i));pending.push(next);}}
 assert.equal(visited.size,WALK_NODES.length);
});
