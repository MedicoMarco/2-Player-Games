import {ArchiveIntro} from "./archive-intro.js";
import {ArchiveDiscovery} from "./archive-discovery.js";
import {ArchiveCoop} from "./archive-coop.js";
import {ArchiveLocks} from "./archive-locks.js";
import {ArchiveVisual} from "./archive-visual.js";
import {ArchiveFold} from "./archive-fold.js";
const engines=new Map([["01-A01",ArchiveIntro],["01-B01",ArchiveIntro],["01-A02",ArchiveDiscovery],["01-B02",ArchiveDiscovery],["01-A03",ArchiveCoop],["01-B03",ArchiveCoop],["01-A04",ArchiveLocks],["01-B04",ArchiveLocks],["01-A05",ArchiveVisual],["01-B05",ArchiveVisual],["01-A06",ArchiveFold],["01-B06",ArchiveFold]]);
const get=id=>{const engine=engines.get(id);if(!engine)throw Error("Room not implemented: "+id);return engine};
export const Archive={
 ids:Object.freeze([...engines.keys()]),
 generate:(id,seed)=>get(id).generate(id,seed),
 initial:d=>get(d.id).initial(d),
 reduce:(d,s,a,k)=>get(d.id).reduce(d,s,a,k),
 validate:(d,s,k)=>get(d.id).validate(d,s,k),
 deserialize:(d,s)=>get(d.id).deserialize(d,s),
 solve:(d,k)=>get(d.id).solve(d,k),
 discoveredClue:(d,s,k)=>get(d.id).discoveredClue(d,s,k),
 reward:(d,s,k)=>get(d.id).reward?.(d,s,k)||null
};
