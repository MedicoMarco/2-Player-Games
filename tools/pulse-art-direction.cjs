'use strict';
/* Render-only metadata; object indices and collision coordinates remain intact. */
const themes=Object.freeze([
  {
    "id": "foundry",
    "pattern": "rivets",
    "backdrop": "chimneys",
    "palette": {
      "color": "#e9bc83",
      "alt": "#6f8490",
      "sky": "#d9e3e5",
      "ink": "#283c49",
      "highlight": "#f5d6a1"
    }
  },
  {
    "id": "crystal",
    "pattern": "facets",
    "backdrop": "crystals",
    "palette": {
      "color": "#a9b5ed",
      "alt": "#776da3",
      "sky": "#e6e2f5",
      "ink": "#3f365e",
      "highlight": "#d6c6ff"
    }
  },
  {
    "id": "ruins",
    "pattern": "masonry",
    "backdrop": "ruins",
    "palette": {
      "color": "#efcb8d",
      "alt": "#ad906e",
      "sky": "#f4e8d0",
      "ink": "#584733",
      "highlight": "#fff0bc"
    }
  },
  {
    "id": "metro",
    "pattern": "windows",
    "backdrop": "skyline",
    "palette": {
      "color": "#a5d9e5",
      "alt": "#6585ad",
      "sky": "#d8e6f4",
      "ink": "#34476a",
      "highlight": "#e2faff"
    }
  },
  {
    "id": "orbital",
    "pattern": "panels",
    "backdrop": "rings",
    "palette": {
      "color": "#c0d8e3",
      "alt": "#778a9f",
      "sky": "#e1e9ee",
      "ink": "#364655",
      "highlight": "#effaff"
    }
  },
  {
    "id": "ocean",
    "pattern": "scales",
    "backdrop": "reefs",
    "palette": {
      "color": "#a6d9cd",
      "alt": "#4c8993",
      "sky": "#d0ecec",
      "ink": "#214f60",
      "highlight": "#d9fff4"
    }
  },
  {
    "id": "volcanic",
    "pattern": "fractures",
    "backdrop": "volcano",
    "palette": {
      "color": "#ffb279",
      "alt": "#9e675e",
      "sky": "#f4ded2",
      "ink": "#583a42",
      "highlight": "#ffe1ae"
    }
  },
  {
    "id": "glacier",
    "pattern": "ice",
    "backdrop": "glaciers",
    "palette": {
      "color": "#b4dce9",
      "alt": "#81a9c1",
      "sky": "#e4f4fa",
      "ink": "#39576a",
      "highlight": "#ffffff"
    }
  },
  {
    "id": "machine",
    "pattern": "gears",
    "backdrop": "machinery",
    "palette": {
      "color": "#dfc5a1",
      "alt": "#8c8a83",
      "sky": "#e7e5df",
      "ink": "#474a4a",
      "highlight": "#f9e3b4"
    }
  },
  {
    "id": "abstract",
    "pattern": "chevrons",
    "backdrop": "polygons",
    "palette": {
      "color": "#e5b7cd",
      "alt": "#a181ba",
      "sky": "#f0e2f3",
      "ink": "#574368",
      "highlight": "#ffe6f4"
    }
  },
  {
    "id": "garden",
    "pattern": "vines",
    "backdrop": "islands",
    "palette": {
      "color": "#c6d9a1",
      "alt": "#79a38e",
      "sky": "#e2f0e2",
      "ink": "#345d54",
      "highlight": "#f1f8c7"
    }
  },
  {
    "id": "digital",
    "pattern": "circuits",
    "backdrop": "data",
    "palette": {
      "color": "#9eddd0",
      "alt": "#6487a0",
      "sky": "#dcecf2",
      "ink": "#2e4d60",
      "highlight": "#c8fff0"
    }
  }
].map(t=>Object.freeze({...t,palette:Object.freeze(t.palette)})));
function themeFor(value){const t=typeof value==='string'?themes.find(t=>t.id===value):themes[value];if(!t)throw Error('Unknown art theme '+value);return t}
function decorate(level,theme,seed){
 const t=themeFor(theme);
 const objects=level.objects.map((o,i)=>o.type!=='block'&&o.type!=='hazard'&&o.type!=='ramp'?{...o}:{...o,visual:{pattern:t.pattern,variant:(Math.imul((seed>>>0)^i,2654435761)>>>0)%3,role:o.side==='island'?'island':o.side==='top'?'ceiling':o.h<=32?'platform':o.h>o.w?'pillar':'mass'}});
 return {...level,...t.palette,objects,visual:{version:1,theme:t.id,backdrop:t.backdrop,palette:{...t.palette},seed:seed>>>0}};
}
module.exports={themes,themeFor,decorate};
