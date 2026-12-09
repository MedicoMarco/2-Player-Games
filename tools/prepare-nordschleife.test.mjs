import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseCenterline,makeReference,validateSurvey,OFFICIAL_LENGTH} from './prepare-nordschleife.mjs';
const csv=readFileSync(new URL('../docs/nordschleife/centerline-osm.csv',import.meta.url),'utf8');

test('reference is complete and stays in original metric scale',()=>{
  const parsed=parseCenterline(csv),ref=makeReference(csv);
  assert.equal(parsed.rows.length,4144);
  assert.equal(ref.sampleCount,4144);
  assert.equal(ref.officialLengthM,OFFICIAL_LENGTH);
  assert.ok(Math.abs(parsed.length-20717.05)<1);
  assert.ok(parsed.maxStep<=5.1);
  assert.deepEqual(ref.points[0],[0,0,0]);
  assert.ok(ref.points.every((p,i)=>i===0||p[0]>ref.points[i-1][0]));
  assert.equal(ref.status,'planar-reference-only');
  assert.equal(ref.heightVerified,false);
  assert.equal(ref.widthVerified,false);
  assert.equal(ref.startFinishVerified,false);
});
test('incomplete or invalid source data is rejected',()=>{
  assert.throws(()=>parseCenterline(csv.split('\n').slice(0,100).join('\n')));
  assert.throws(()=>parseCenterline(csv.replace('s_m,x_m,y_m,psi_rad,kappa_1pm','bad,header')));
});
test('missing survey, height and start registration are not accepted',()=>{
  const ref=makeReference(csv);
  assert.throws(()=>validateSurvey(ref,null));
  const survey={source:'synthetic test only',license:'test',referenceSampleCount:ref.sampleCount,referenceLengthM:ref.sourceLengthM,t13ChainageM:0,samples:ref.points.map(p=>[p[0],500,4,4,0])};
  assert.throws(()=>validateSurvey(ref,survey),/Height profile/);
  assert.throws(()=>validateSurvey(ref,{...survey,t13ChainageM:null}),/T13/);
  assert.throws(()=>validateSurvey(ref,{...survey,samples:survey.samples.slice(0,-1)}),/Every centerline/);
});
