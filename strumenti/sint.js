const fs=require('fs');const h=fs.readFileSync(process.argv[2],'utf8');let n=0,e=0;
for(const m of h.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)){n++;try{new Function(m[2]);}catch(x){e++;console.log('ERRORE script',n,m[1],x.message);}}
console.log('script',n,'errori',e);
