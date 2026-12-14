import test from 'node:test';
import assert from 'node:assert/strict';
import {GET} from '../src/app/api/health/route';

test('Healthcheck disponibile senza dipendere dai servizi esterni',async()=>{
 const status=GET();
 assert.equal(status.status,200);
 assert.equal((await status.json()).status,'ok');
});
