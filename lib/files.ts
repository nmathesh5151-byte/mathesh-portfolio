import fs from "node:fs";import path from "node:path";
export const has=(f:string)=>fs.existsSync(path.join(process.cwd(),"public",f));
