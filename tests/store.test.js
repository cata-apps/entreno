import test from 'node:test'; import assert from 'node:assert/strict';
import {num,parseBackup,blank,unsaved,nextId,isRecord,history,lastSets} from '../store.js';
const L=(rid,w,r,at=1)=>({at,rid,name:'x',mins:1,ex:[{id:'banca',sets:[{w,r}]}]});
test('acepta coma decimal',()=>{assert.equal(num('62,5'),62.5);assert.equal(num(''),null);assert.equal(num('-3'),null);});
test('rota las rutinas',()=>{assert.equal(nextId([]),'torsoA');assert.equal(nextId([L('torsoA',1,1)]),'piernaA');assert.equal(nextId([L('piernaB',1,1),L('c1',1,1)]),'torsoA');});
test('récord',()=>{const l=[L('a',60,8)];assert(!isRecord([],'banca',[{w:9,r:9}]));assert(isRecord(l,'banca',[{w:60,r:9}]));assert(isRecord(l,'banca',[{w:62.5,r:5}]));assert(!isRecord(l,'banca',[{w:60,r:8}]));assert.equal(history(l,'banca').length,1);assert.deepEqual(lastSets(l,'banca'),[{w:60,r:8}]);});
test('copia de seguridad',()=>{const d={...blank(),logs:[L('a',60,8)]};assert.equal(parseBackup(JSON.stringify(d)).logs.length,1);assert.throws(()=>parseBackup('{}'));assert.throws(()=>parseBackup('{"v":1,"custom":[],"logs":[{"at":1}],"yoga":[]}'));});
test('aviso de copia',()=>{const D=864e5,now=100*D,d={...blank(),logs:[L('a',60,8,92*D),L('a',60,8,99*D)]};assert.equal(unsaved(blank(),now),0);assert.equal(unsaved(d,now),2);assert.equal(unsaved({...d,backupAt:93*D},now),0);assert.equal(unsaved({...d,yoga:[{at:93*D}]},now),3);});
