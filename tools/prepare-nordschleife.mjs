// Offline preparation of the Nordschleife. No runtime network requests.
// Source data: docs/nordschleife/centerline-osm.csv (ODbL 1.0).
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

export const OFFICIAL_LENGTH=20832;
export function parseCenterline(csv){
  const lines=csv.trim().split(/\r?\n/).filter(s=>s.trim()&&!s.startsWith('#'));
  if(lines.shift()!=='s_m,x_m,y_m,psi_rad,kappa_1pm')throw Error('Unexpected reference columns');
  const rows=lines.map((s,i)=>{
    const a=s.split(',').map(Number);
    if(a.length!==5||!a.every(Number.isFinite)||a[0]!==i*5)throw Error('Invalid sample '+i);
    return a;
  });
  if(rows.length<4000||rows.length>4300)throw Error('Expected full five-metre lap');
  let length=0,maxStep=0;
  const chain=[0];
  for(let i=0;i<rows.length;i++){
    const a=rows[i],b=rows[(i+1)%rows.length],step=Math.hypot(b[1]-a[1],b[2]-a[2]);
    if(step<=0||step>5.1)throw Error('Invalid centerline spacing '+i);
    length+=step;maxStep=Math.max(step,maxStep);chain.push(length);
  }
  if(Math.abs(length-OFFICIAL_LENGTH)>OFFICIAL_LENGTH*.01)throw Error('Unexpected lap length');
  return {rows,chain,length,maxStep};
}
// A reference preview has real planar shape but is deliberately not playable.
// Do not silently normalize the coordinates to an official distance.
export function makeReference(csv){
  const {rows,chain,length,maxStep}=parseCenterline(csv);
  const x0=rows[0][1],z0=rows[0][2];
  return {schema:1,layout:'Nordschleife',status:'planar-reference-only',
    officialLengthM:OFFICIAL_LENGTH,sourceLengthM:length,maxStepM:maxStep,
    sampleCount:rows.length,startFinishVerified:false,worldRegistrationVerified:false,
    heightVerified:false,widthVerified:false,landscapeVerified:false,
    source:{url:'https://github.com/pfyhr/kerbhopping/blob/main/tracks/nordschleife.csv',osmRelation:38566,license:'ODbL-1.0',attribution:'© OpenStreetMap contributors',notes:'Periodic Gaussian smoothing sigma 6 m upstream. No elevation.'},
    points:rows.map((r,i)=>[+chain[i].toFixed(4),+(r[1]-x0).toFixed(4),+(r[2]-z0).toFixed(4)])};
}
// Survey samples must be registered to the same planar coordinates and chainage.
// Elevation is absolute; never manufacture missing heights or use a flat fallback.
// This is an offline quality gate, not evidence that the underlying survey is correct.
export function validateSurvey(reference,survey){
  if(reference.status!=='planar-reference-only'||!Array.isArray(reference.points))throw Error('Invalid reference');
  if(!survey||typeof survey.source!=='string'||!survey.source.trim()||typeof survey.license!=='string'||!survey.license.trim())throw Error('Survey provenance required');
  if(survey.referenceSampleCount!==reference.sampleCount||Math.abs(survey.referenceLengthM-reference.sourceLengthM)>.01||!Number.isFinite(survey.referenceLengthM))throw Error('Survey/reference mismatch');
  if(!Number.isFinite(survey.t13ChainageM)||survey.t13ChainageM<0||survey.t13ChainageM>=reference.sourceLengthM)throw Error('Measured T13 registration required');
  if(!Array.isArray(survey.samples)||survey.samples.length!==reference.sampleCount)throw Error('Every centerline sample requires a survey row');
  const a=survey.samples;
  let low=Infinity,high=-Infinity,maxGrade=0;
  for(let i=0;i<a.length;i++){
    // [chainage, elevation AMSL, left half-width, right half-width, crossfall ratio].
    const row=a[i];
    if(!Array.isArray(row)||row.length!==5||!row.every(Number.isFinite)||Math.abs(row[0]-reference.points[i][0])>.01)throw Error('Missing or unregistered survey row '+i);
    const [,h,l,r,c]=row;
    if(h<250||h>750||l<=0||r<=0||l+r<4||l+r>20||Math.abs(c)>.5)throw Error('Survey value outside plausibility bounds at '+i);
    low=Math.min(low,h);high=Math.max(high,h);
    const next=a[(i+1)%a.length];
    if(!Array.isArray(next)||!Number.isFinite(next[1]))throw Error('Missing next height');
    const ds=i===a.length-1?reference.sourceLengthM-row[0]:reference.points[i+1][0]-row[0];
    maxGrade=Math.max(maxGrade,Math.abs(next[1]-h)/ds);
  }
  if(high-low<250||high-low>360||maxGrade>.35)throw Error('Height profile failed plausibility checks');
  return {sampleCount:a.length,lowestM:low,highestM:high,reliefM:high-low,maxGrade,
    status:'survey-plausibility-passed-not-independently-verified'};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [csv,output,surveyPath]=process.argv.slice(2);
  if(!csv||!output)throw Error('Usage: node tools/prepare-nordschleife.mjs <centerline.csv> <reference.json> [survey.json]');
  const ref=makeReference(readFileSync(csv,'utf8'));
  if(surveyPath)console.log(validateSurvey(ref,JSON.parse(readFileSync(surveyPath,'utf8'))));
  writeFileSync(output,JSON.stringify(ref)+'\n');
  console.log({status:ref.status,samples:ref.sampleCount,sourceLengthM:ref.sourceLengthM,officialLengthM:ref.officialLengthM});
}
