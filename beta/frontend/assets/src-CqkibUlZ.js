import{o as e}from"./rolldown-runtime-C0FnF6B9.js";import{D as t,L as n,d as r,v as i}from"./src-JxvMr9_A.js";import{At as a,D as o,Dn as s,Dr as c,Fi as l,K as u,Li as d,Pn as f,Qt as p,Rn as m,Xt as h,ct as g,en as _,ft as v,n as y,nn as b,ot as x,pn as S,qn as C,rn as w,tn as T,x as E}from"./src-BU3HyKxo.js";import{t as D}from"./util-CIuJoRXW.js";import{$ as O,J as k,at as A,gt as j,st as M}from"./index-DQ_8r9Fb.js";var N=e(l(),1),P=c((0,N.jsx)(`path`,{d:`M16.01 11H4v2h12.01v3L20 12l-3.99-4z`}),`ArrowRightAlt`),F=e(d()),I=e(j());function L(){I.default.send({hitType:`pageview`,page:`/doc`});let{params:{currentTab:e}}=v(`/doc/:currentTab`)??{params:{currentTab:``}};return b(p,{children:[b(s,{container:!0,sx:{px:2,py:1},children:[T(s,{sx:{flexGrow:1},children:T(C,{variant:`h6`,children:`Documentation`})}),T(s,{children:T(C,{variant:`h6`,children:T(a,{color:`info`,children:`Version 3`})})})]}),T(n,{}),T(f,{children:b(s,{container:!0,spacing:1,children:[T(s,{size:{xs:12,md:2},children:T(p,{bgt:`light`,sx:{height:`100%`},children:b(O,{orientation:`vertical`,value:e,"aria-label":`Documentation Navigation`,sx:{borderRight:1,borderColor:`divider`},children:[T(A,{label:`Overview`,value:``,component:k,nativeButton:!1,to:``}),T(A,{label:`Key naming convention`,value:`KeyNaming`,component:k,nativeButton:!1,to:`KeyNaming`}),T(A,{label:T(`code`,{children:`StatKey`}),value:`StatKey`,component:k,nativeButton:!1,to:`StatKey`}),T(A,{label:T(`code`,{children:`ArtifactSetKey`}),value:`ArtifactSetKey`,component:k,nativeButton:!1,to:`ArtifactSetKey`}),T(A,{label:T(`code`,{children:`CharacterKey`}),value:`CharacterKey`,component:k,nativeButton:!1,to:`CharacterKey`}),T(A,{label:T(`code`,{children:`WeaponKey`}),value:`WeaponKey`,component:k,nativeButton:!1,to:`WeaponKey`}),T(A,{label:T(`code`,{children:`MaterialKey`}),value:`MaterialKey`,component:k,nativeButton:!1,to:`MaterialKey`}),T(A,{label:`Version History`,value:`VersionHistory`,component:k,nativeButton:!1,to:`VersionHistory`})]})})}),T(s,{size:{xs:12,md:10},children:T(p,{bgt:`light`,sx:{height:`100%`},children:T(f,{children:T(F.Suspense,{fallback:T(S,{variant:`rectangular`,width:`100%`,height:600}),children:b(g,{children:[T(x,{index:!0,element:T(H,{})}),T(x,{path:`/VersionHistory`,element:T(Y,{})}),T(x,{path:`/MaterialKey`,element:T(J,{})}),T(x,{path:`/ArtifactSetKey`,element:T(G,{})}),T(x,{path:`/WeaponKey`,element:T(q,{})}),T(x,{path:`/CharacterKey`,element:T(K,{})}),T(x,{path:`/StatKey`,element:T(W,{})}),T(x,{path:`/KeyNaming`,element:T(U,{})})]})})})})})]})})]})}var R=`interface IGOOD {
  format: "GOOD" // A way for people to recognize this format.
  version: number // GOOD API version.
  source: string // The app that generates this data.
  characters?: ICharacter[]
  artifacts?: IArtifact[]
  weapons?: IWeapon[]
  materials?: { // Added in version 2
    [key:MaterialKey]: number
  }
}`,z=`interface IArtifact {
  setKey: SetKey //e.g. "GladiatorsFinale"
  slotKey: SlotKey //e.g. "plume"
  level: number //0-20 inclusive
  rarity: number //1-5 inclusive
  mainStatKey: StatKey
  location: CharacterKey|"" //where "" means not equipped.
  lock: boolean //Whether the artifact is locked in game.
  substats: ISubstat[]
  // Below are new to GOOD 3
  totalRolls?: number // 3-9 for valid 5* artifacts; includes starting rolls
  astralMark?: boolean // Favorite star in-game
  elixirCrafted?: boolean // Flag for if the artifact was created using Sanctifying Elixir. This guarantees the main stat + 2 additional rolls on the first 2 substats
  unactivatedSubstats?: ISubstat[] // Unactivated substat(s). Once a substat is activated, it should be moved to \`substats\` instead
}

interface ISubstat {
  key: StatKey //e.g. "critDMG_"
  value: number //e.g. 19.4
  // Below is new to GOOD 3
  initialValue?: number // Initial roll of the artifact, if it is known. This includes the first roll of this stat, even if it was not revealed initially e.g. from \`unactivatedSubstats\`
}

type SlotKey = "flower" | "plume" | "sands" | "goblet" | "circlet"`,B=`interface IWeapon {
  key: WeaponKey //"CrescentPike"
  level: number //1-90 inclusive
  ascension: number //0-6 inclusive. need to disambiguate 80/90 or 80/80
  refinement: number //1-5 inclusive
  location: CharacterKey | "" //where "" means not equipped.
  lock: boolean //Whether the weapon is locked in game.
}`,V=`interface ICharacter {
  key: CharacterKey //e.g. "Rosaria"
  level: number //1-100 inclusive
  constellation: number //0-6 inclusive
  ascension: number //0-6 inclusive. need to disambiguate 80/90 or 80/80
  talent: { //does not include boost from constellations. 1-15 inclusive
    auto: number
    skill: number
    burst: number
  }
}`;function H(){return b(_,{children:[T(C,{gutterBottom:!0,variant:`h4`,children:`Genshin Open Object Description (GOOD)`}),b(C,{gutterBottom:!0,children:[T(`strong`,{children:`GOOD`}),` is a data format description to map Genshin Data into a parsable JSON. This is intended to be a standardized format to allow Genshin developers/programmers to transfer data without needing manual conversion.`]}),T(C,{gutterBottom:!0,children:`As of version 6.0.0, Genshin Optimizer's database export conforms to this format.`}),T(h,{text:R}),T(`br`,{}),T(C,{gutterBottom:!0,variant:`h4`,children:`Artifact data representation`}),T(h,{text:z}),T(`br`,{}),T(C,{gutterBottom:!0,variant:`h4`,children:`Weapon data representation`}),T(h,{text:B}),T(`br`,{}),T(C,{gutterBottom:!0,variant:`h4`,children:`Character data representation`}),T(h,{text:V})]})}function U(){return b(p,{children:[T(f,{children:T(C,{children:`Key Naming Convention`})}),T(n,{}),b(f,{children:[b(C,{gutterBottom:!0,children:[`The keys in the GOOD format, like Artifact sets, weapon keys, character keys, are all in `,T(`strong`,{children:`PascalCase`}),`. This makes the name easy to derive from the in-game text, assuming no renames occur. If a rename is needed, then the standard will have to increment versions. (Last change was in 1.2 when the Prototype weapons were renamed)`]}),b(C,{gutterBottom:!0,children:[` `,`To derive the PascalKey from a specific name, remove all symbols from the name, and Capitalize each word:`]}),b(C,{children:[T(`code`,{children:`Gladiator's Finale`}),` `,T(P,{sx:{verticalAlign:`bottom`}}),` `,T(`code`,{children:`GladiatorsFinale`})]}),b(C,{children:[T(`code`,{children:`Spirit Locket of Boreas`}),` `,T(P,{sx:{verticalAlign:`bottom`}}),` `,T(`code`,{children:`SpiritLocketOfBoreas`})]}),b(C,{children:[T(`code`,{children:`"The Catch"`}),` `,T(P,{sx:{verticalAlign:`bottom`}}),` `,T(`code`,{children:`TheCatch`})]})]})]})}function W(){let{t:e}=w(`statKey_gen`),t=`type StatKey\n  = ${[`hp`,`hp_`,`atk`,`atk_`,`def`,`def_`,`eleMas`,`enerRech_`,`heal_`,`critRate_`,`critDMG_`,`physical_dmg_`,`anemo_dmg_`,`geo_dmg_`,`electro_dmg_`,`hydro_dmg_`,`pyro_dmg_`,`cryo_dmg_`,`dendro_dmg_`].map(t=>`"${t}" //${e(t)}${D(t)}`).join(`
  | `)}`;return b(_,{children:[T(C,{gutterBottom:!0,variant:`h4`,children:`StatKey`}),T(h,{text:t})]})}function G(){let{t:e}=w(`artifactNames_gen`),t=`type ArtifactSetKey\n  = ${[...new Set(u)].sort().map(t=>`"${t}" //${e(`artifactNames_gen:${t}`)}`).join(`
  | `)}`;return b(_,{children:[T(C,{gutterBottom:!0,variant:`h4`,children:`ArtifactSetKey`}),T(h,{text:t})]})}function K(){let{t:e}=w(`charNames_gen`),t=i(),{gender:n}=r(),a=`type CharacterKey\n  = ${[...new Set(E)].sort().map(r=>`"${r}" //${e(`charNames_gen:${o(t.chars.LocationToCharacterKey(r),n)}`)}`).join(`
  | `)}`;return b(_,{children:[T(C,{gutterBottom:!0,variant:`h4`,children:`CharacterKey`}),T(h,{text:a})]})}function q(){let{t:e}=w(`weaponNames_gen`),t=`type WeaponKey\n  = ${[...new Set(y)].sort().map(t=>`"${t}" //${e(`weaponNames_gen:${t}`)}`).join(`
  | `)}`;return b(_,{children:[T(C,{gutterBottom:!0,variant:`h4`,children:`WeaponKey`}),T(h,{text:t})]})}function J(){let{t:e}=w(`material_gen`),n=`type MaterialKey\n  = ${Object.keys(t.material).sort().map(t=>`"${t}" // ${e(`${t}.name`)}`).join(`
  | `)}`;return b(_,{children:[T(C,{gutterBottom:!0,variant:`h4`,children:`MaterialKey`}),b(C,{gutterBottom:!0,children:[`The item names are taken from the english translation, and then converted into`,` `,T(M,{component:k,to:`KeyNaming`,children:T(`code`,{children:`PascalCase`})}),`.`]}),T(h,{text:n})]})}function Y(){return b(m,{sx:{display:`flex`,flexDirection:`column`,gap:2},children:[T(C,{gutterBottom:!0,variant:`h4`,children:`Version History`}),b(p,{children:[T(f,{children:T(C,{children:`Version 1`})}),T(n,{}),T(f,{children:b(C,{children:[`Created general `,T(`code`,{children:`IGOOD`}),` format with character, weapon, artifact fields.`]})})]}),b(p,{children:[T(f,{children:T(C,{children:`Version 2`})}),T(n,{}),T(f,{children:b(C,{children:[`Adds `,T(`code`,{children:`materials`}),` field to `,T(`code`,{children:`IGOOD`}),`. All other fields remain the same. V2 is backwards compatible with V1.`]})})]}),b(p,{children:[T(f,{children:T(C,{children:`Version 3`})}),T(n,{}),T(f,{children:b(C,{children:[`Adds new fields to `,T(`code`,{children:`IArtifact`}),` to represent new in-game properties, store initial rolls for reroll information, and help differentiate between 3 and 4-line starts for 5* artifacts. All other fields remain the same. V3 is backwards compatible with V2.`,T(`br`,{}),`New fields for `,T(`code`,{children:`IArtifact`}),`:`,` `,T(`code`,{children:`totalRolls, astralMark, elixirCrafted, unactivatedSubstats`}),T(`br`,{}),`New field for `,T(`code`,{children:`ISubstat`}),`: `,T(`code`,{children:`initialValue`})]})})]})]})}export{L as default};