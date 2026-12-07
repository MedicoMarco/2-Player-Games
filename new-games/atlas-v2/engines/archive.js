import {ArchiveIntro} from "./archive-intro.js";
import {ArchiveDiscovery} from "./archive-discovery.js";
const engines=new Map([["01-A01",ArchiveIntro],["01-B01",ArchiveIntro],["01-A02",ArchiveDiscovery],["01-B02",ArchiveDiscovery]]);
const get=id=>{const engine=engines.get(id);if(!engine)throw Error("Room not implemented: "+id);return engine};
export const Archive={
 ids:Object.freeze([...engines.keys()]),
 generate:(id,seed)=>get(id).generate(id,seed),
 initial:d=>get(d.id).initial(d),
 reduce:(d,s,a)=>get(d.id).reduce(d,s,a),
 validate:(d,s)=>get(d.id).validate(d,s),
 deserialize:(d,s)=>get(d.id).deserialize(d,s),
 solve:d=>get(d.id).solve(d),
 discoveredClue:(d,s)=>get(d.id).discoveredClue(d,s),
 reward:(d,s)=>get(d.id).reward?.(d,s)||null
};
