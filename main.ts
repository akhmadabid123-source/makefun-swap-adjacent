import{readFileSync}from"fs";
const s=readFileSync(0,"utf8");
process.stdout.write(s.split("\n").map(l=>{const a=[...l];for(let i=0;i+1<a.length;i+=2)[a[i],a[i+1]]=[a[i+1],a[i]];return a.join("")}).join("\n"));
