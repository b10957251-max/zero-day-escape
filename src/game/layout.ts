export const WIDTH=3200,HEIGHT=2400;
export type Rect={x:number;y:number;w:number;h:number};
export type Position={x:number;y:number};
// Each room uses a separate traversable floor plan; gaps are wide enough for the player.
function baseWalls(room:number):Rect[]{
 switch(room){
 case 0: return [{x:350,y:420,w:540,h:40},{x:350,y:420,w:40,h:350},{x:1450,y:420,w:540,h:40},{x:1950,y:420,w:40,h:350},{x:350,y:1100,w:540,h:40},{x:1450,y:1100,w:540,h:40}];
 case 1: return [350,680,1010,1340,1670,2000].map(x=>({x,y:620,w:110,h:650}));
 case 2: return [{x:900,y:500,w:40,h:650},{x:1460,y:500,w:40,h:650},{x:250,y:850,w:440,h:40},{x:1710,y:850,w:440,h:40},{x:900,y:500,w:560,h:40},{x:900,y:1110,w:180,h:40},{x:1320,y:1110,w:180,h:40}];
 default: return [{x:650,y:500,w:1100,h:40},{x:650,y:500,w:40,h:700},{x:1710,y:500,w:40,h:700},{x:650,y:1160,w:350,h:40},{x:1400,y:1160,w:350,h:40}];
 }
}
export function walls(room:number):Rect[]{return baseWalls(room).map(r=>({x:Math.round(r.x*4/3),y:Math.round(r.y*4/3),w:Math.round(r.w*4/3),h:Math.round(r.h*4/3)}))}
export function blocked(x:number,y:number,room:number,pad=30){return x<65||y<65||x>WIDTH-65||y>HEIGHT-65||walls(room).some(r=>x>r.x-pad&&x<r.x+r.w+pad&&y>r.y-pad&&y<r.y+r.h+pad)}
export function placements(seed:number,room:number,count:number):Position[]{
 let n=(seed+room*7919)>>>0;const rand=()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296};
 const pool:Position[]=[];for(let y=170;y<HEIGHT-150;y+=135)for(let x=170;x<WIDTH-140;x+=135)if(!blocked(x,y,room,115)&&Math.hypot(x-terminal.x,y-terminal.y)>150&&Math.hypot(x-exit.x,y-exit.y)>150&&Math.hypot(x-start.x,y-start.y)>150)pool.push({x,y});
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}const chosen:Position[]=[];
 for(const [qx,qy] of [[0,0],[1,0],[0,1],[1,1]]){const i=pool.findIndex(p=>Number(p.x>=WIDTH/2)===qx&&Number(p.y>=HEIGHT/2)===qy);if(i>=0)chosen.push(...pool.splice(i,1));}
 const result=[...chosen,...pool].slice(0,count);for(let i=result.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result;
}
export const start={x:1600,y:2100},terminal={x:1600,y:460},exit={x:2960,y:300};
