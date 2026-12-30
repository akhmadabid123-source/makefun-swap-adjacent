import{readFileSync}from"fs";
const s=readFileSync(0,"utf8");
process.stdout.write(s.replace(/([^\n])([^\n])/gu,"$2$1"));
