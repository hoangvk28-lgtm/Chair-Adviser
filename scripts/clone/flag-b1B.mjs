import { readFileSync, writeFileSync } from "fs";
import { prose } from "./cross-dupe.mjs";
const slugs = readFileSync("scripts/clone/list-b1-B.txt","utf-8").split(/\s+/).filter(Boolean);
const sents=[];
for (const s of slugs){const j=JSON.parse(readFileSync(`scripts/clone/specs/${s}.json`,"utf-8"));
 for(const x of prose(j).split(/(?<=[.!?])\s+/).map(t=>t.trim())){ if(x.length<45)continue;
  sents.push({s,x,toks:new Set(x.toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2))});}}
const jac=(a,b)=>{let i=0;for(const t of a)if(b.has(t))i++;return i/(a.size+b.size-i)};
const flag={};
for(let i=0;i<sents.length;i++)for(let k=i+1;k<sents.length;k++){if(sents[i].s===sents[k].s)continue;
 if(jac(sents[i].toks,sents[k].toks)>=0.9){for(const q of [sents[i],sents[k]]){(flag[q.s]??=new Set()).add(q.x)}}}
let out="";let tot=0;
for(const s of slugs){const f=[...(flag[s]||[])];tot+=f.length;out+=`## ${s} (${f.length})\n`+f.map(x=>"- "+x).join("\n")+"\n";}
writeFileSync("scripts/clone/flag-b1B.txt",out);console.log(tot);
