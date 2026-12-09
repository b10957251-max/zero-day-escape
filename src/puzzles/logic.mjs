export const vigDecrypt=(cipher,key)=>[...cipher].map((c,i)=>String.fromCharCode(65+(c.charCodeAt(0)-key.charCodeAt(i%key.length)+26)%26)).join('');
export const hash=x=>(3*x+5)%11;
export const hashTarget=9;
export const playfair=(plain,key)=>{const m=[...new Set((key+'ABCDEFGHIJKLMNOPQRSTUVWXYZ').toUpperCase().replace(/J/g,'I'))];let out='';for(let i=0;i<plain.length;i+=2){const a=m.indexOf(plain[i]),b=m.indexOf(plain[i+1]),r=Math.floor(a/5),s=Math.floor(b/5),c=a%5,d=b%5;out+=r===s?m[r*5+(c+1)%5]+m[s*5+(d+1)%5]:c===d?m[((r+1)%5)*5+c]+m[((s+1)%5)*5+d]:m[r*5+d]+m[s*5+c]}return out};
export const answers=[vigDecrypt('SPKTI','SECRET'),String(Array.from({length:11},(_,i)=>i).find(i=>hash(i)===hashTarget)),playfair('DMNXSU','SECURITY'),'CABD'];
export const finalCode=answers[3];
export const verifyPuzzle=(i,a)=>a.trim().toUpperCase()===answers[i];
