export type Spot={id:string;name:string;x:number;kind:string;text:string;needs?:string;gives?:string;required?:boolean;category?:string};
const clue=(id:string,name:string,kind:string,text:string,extra:Partial<Spot>={}):Spot=>({id,name,kind,text,x:0,required:true,category:'線索',...extra});
const decoy=(id:string,name:string,text:string):Spot=>({id,name,text,x:0,kind:'screen',category:'紀錄'});
export const rooms:{name:string;color:number;spots:Spot[]}[]=[
{name:'廢棄辦公室',color:0x433a32,spots:[clue('board','密碼白板','board','A=0 至 Z=25，密文減去金鑰。（提示：第一個字母 S−S → A）'),clue('paper','碎紙籃','box','拼起碎紙後看見「SECRET」，並取得「抽屜鑰匙」。',{gives:'drawerKey'}),clue('drawer','上鎖抽屜','desk','金鑰必須與密文等長。',{needs:'drawerKey'}),decoy('memo','員工便條','機台更換電池紀錄。')]},
{name:'資料伺服器室',color:0x123b4a,spots:[clue('rack','機櫃標籤','rack','雜湊公式：H(x)=(3x+5) mod K'),clue('badge','維護工具箱','box','K=11'),clue('backup','備援終端','screen','伺服器紀錄的目標雜湊值為 9'),decoy('archive','舊版資料架','舊版停用紀錄。')]},
{name:'地下研究室',color:0x30334d,spots:[clue('server','加密伺服器','rack','利用 Playfair Cipher 的方式加密'),clue('key','私鑰保管箱','box','Keyword 為 SECURITY'),clue('record','系統紀錄終端','screen','明文＝DMNXSU'),decoy('lab','實驗電源','設備巡檢完成。')]},
{name:'中央控制核心',color:0x143b37,spots:[clue('q1','線索 1','board','下列何者屬於非對稱式加密？\nA. AES\nB. DES\nC. RSA\nD. Caesar Cipher'),clue('q2','線索 2','screen','若 Alice 要製作自己的數位簽章給 Bob，應使用哪一把金鑰？\nA. Alice 的私密金鑰\nB. Bob 的私密金鑰\nC. Alice 的公開金鑰\nD. Bob 的公開金鑰'),clue('q3','線索 3','box','多因子認證的主要因素何者錯誤？\nA. Something you know（你知道的事物）\nB. Something you want（你想要的事物）\nC. Something you are（你的生物特徵）\nD. Something you have（你擁有的事物）'),clue('q4','線索 4','desk','下列何者為數位鑑識四大步驟的順序？\nA. 呈現 → 搜集 → 分析 → 保存\nB. 分析 → 搜集 → 保存 → 呈現\nC. 搜集 → 呈現 → 分析 → 保存\nD. 搜集 → 保存 → 分析 → 呈現')]}
];
for(const r of rooms){
 const decoys=[
 ['空置物櫃','rack','只有灰塵與一張褪色標籤，沒有可用線索。','空值'],
 ['封存資料箱','box','舊版密碼 000000。封條註記：測試環境停用，非本區通行碼。','紀錄'],
 ['休息桌','desk','咖啡早已冷掉。便條寫著：「下班記得關燈。」','紀錄'],
 ['損壞工作站','screen','硬碟已移除，沒有留下資料。','空值'],
 ['維修儲物箱','box','箱子是空的，只有缺角的泡棉。','空值'],
 ['過期公告','board','上個月的消防演練公告，與目前任務無關。','紀錄']
 ];
 decoys.forEach(([name,kind,text,category],j)=>r.spots.push({id:'decoy'+j,name,kind,text,category,x:0}));
}
export const collected=(room:number,seen:string[])=>rooms[room].spots.filter(s=>s.required&&seen.includes(`${room}:${s.id}`)).length;
export const needed=(room:number)=>rooms[room].spots.filter(s=>s.required).length;
export const ready=(room:number,seen:string[])=>collected(room,seen)===needed(room);
export const questions=['密文：SPKTI。請還原五個英文字母。','從 0 開始，找出第一個符合目標雜湊值的識別碼。','請探索房間，根據線索完成任務。','將線索 1、2、3、4 的正確選項依序串接為四位英文字母。'];
