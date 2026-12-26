/*Playslate Interactive HTML5 Canvas Tactics Board Engine(<35 KB,zero deps,XSS-safe)*/
(()=>{
"use strict";const PI=Math.PI;
const WATERMARK="Made with Playslate — devluce-studio.web.app/playslate";
const UK=["full","half","fullP","halfP","move","run","cut","pass","screen","dribble","erase","undo","clear","play","pause","reset","png","stepOf","rotate","pPl","ice","field","arc675","arc724","tPre","tPng","tRot","tClr","tRst","tPP1","tPP0"];
const PK=["s433","s442","s352","f121","f22","f31","b5out","bhorns","b23","h60","h51","h321","v51","v42","vw","i122","iumb","ibox","fh433","fh3331","fhpc","w33","w42","w65"];
const L={
en:{u:["Full Court","Half Court","Full Pitch","Half Pitch","Move","Run","Cut","Pass","Screen","Dribble","Eraser","Undo","Clear Lines","Play","Pause","Reset","Save as PNG","Step {c}/{t}","Rotate","Power Play","Ice 6v6","Field 11v11","3-pt 6.75 m","3-pt 7.24 m","Switched to {f}","Saved PNG board","Rotated one spot","Cleared drawn lines","Reset play to Step 1","Flying GK active","Standard 5v5 active"],p:["4-3-3 Attack","4-4-2 Balanced","3-5-2 Back Three","1-2-1 Diamond","2-2 Box","3-1 Pivot","5-Out Motion","Horns","2-3 Zone","6-0 Defense","5-1 Defense","3-2-1 Defense","5-1 Rotation","4-2 Two Setters","W Serve Receive","1-2-2 Forecheck","Umbrella PP","Box PK","4-3-3 Standard","3-3-3-1 Press","Penalty Corner","3-3 Arc","4-2 Two Centers","6-on-5 Man-Up"]},
ko:{u:["풀코트","반코트","풀피치","반피치","이동","달리기","컷","패스","스크린","드리블","지우개","되돌리기","선 지우기","재생","일시정지","초기화","PNG로 저장","단계 {c}/{t}","로테이션","파워플레이","아이스 6대6","필드 11대11","3점 6.75 m","3점 7.24 m","배치를 바꿨어요: {f}","PNG 작전판을 저장했어요","선수들을 한 칸씩 돌렸어요","그린 선을 모두 지웠어요","1단계로 되돌렸어요","파워플레이 배치를 켰어요","기본 5인제 배치로 돌아갔어요"],p:["4-3-3 공격형","4-4-2 균형형","3-5-2 스리백","1-2-1 다이아몬드","2-2 박스","3-1 피보","5아웃 모션","혼즈","2-3 지역방어","6-0 수비","5-1 수비","3-2-1 수비","5-1 로테이션","4-2 투세터","W 리시브","1-2-2 포체크","엄브렐러 PP","박스 PK","4-3-3 기본","3-3-3-1 압박","페널티 코너","3-3 아크","4-2 더블 센터","6대5 수적 우위"]},
ja:{u:["フルコート","ハーフ","フルピッチ","ハーフピッチ","移動","ラン","カット","パス","スクリーン","ドリブル","消しゴム","元に戻す","線を消す","再生","一時停止","戻す","PNGで保存","ステップ {c}/{t}","ローテ","パワープレー","アイス 6人制","フィールド 11人制","3P 6.75 m","3P 7.24 m","{f}に変更しました","PNG画像を保存しました","1つずつローテーションしました","描画ラインを消去しました","ステップ1に戻しました","パワープレー配置にしました","基本5人制に戻しました"],p:["4-3-3 攻撃型","4-4-2 バランス型","3-5-2 3バック","1-2-1 ダイヤモンド","2-2 ボックス","3-1 ピヴォ","5アウト","ホーンズ","2-3 ゾーン","6-0 ディフェンス","5-1 ディフェンス","3-2-1 ディフェンス","5-1 ローテ","4-2 ツーセッター","Wレシーブ","1-2-2 フォアチェック","アンブレラ PP","ボックス PK","4-3-3 ベーシック","3-3-3-1 プレス","ペナルティコーナー","3-3 アーク","4-2 ダブルセンター","6対5 マンアップ"]},
es:{u:["Completo","Mitad","Campo entero","Medio campo","Mover","Carrera","Corte","Pase","Bloqueo","Regate","Borrar","Deshacer","Limpiar","Reproducir","Pausa","Reiniciar","Guardar PNG","Paso {c}/{t}","Rotar","Juego de 5","Hielo 6x6","Hierba 11x11","Línea 6,75 m","Línea 7,24 m","Formación cambiada: {f}","Imagen PNG guardada","Todos rotaron un puesto","Líneas borradas","Reiniciado al paso 1","Portero jugador activo","Formación 5x5 estándar"],p:["4-3-3 ofensivo","4-4-2 clásico","3-5-2 línea de 3","1-2-1 rombo","2-2 cuadrado","3-1 con pívot","5 abiertos","Horns","Zona 2-3","Defensa 6-0","Defensa 5-1","Defensa 3-2-1","Sistema 5-1","Sistema 4-2","Recepción en W","1-2-2 presión","Paraguas (PP)","Caja (PK)","4-3-3 básico","3-3-3-1 presión","Penalti córner","3-3 en arco","4-2 doble boya","6x5 superioridad"]},
de:{u:["Ganzfeld","Halbfeld","Ganzfeld","Halbfeld","Bewegen","Laufweg","Cut","Pass","Block","Dribbeln","Löschen","Zurück","Linien weg","Abspielen","Pause","Reset","PNG speichern","Schritt {c}/{t}","Rotieren","Powerplay","Eis 6v6","Feld 11v11","3er 6,75 m","3er 7,24 m","Formation gewechselt: {f}","PNG-Tafel gespeichert","Um eine Position rotiert","Gezeichnete Linien gelöscht","Auf Schritt 1 zurückgesetzt","Flying Goalkeeper aktiv","Standard 5 gegen 5 aktiv"],p:["4-3-3 offensiv","4-4-2 ausgewogen","3-5-2 3er-Kette","1-2-1 Raute","2-2 Quadrat","3-1 mit Pivot","5-Out","Horns","2-3-Zone","6:0-Abwehr","5:1-Abwehr","3:2:1-Abwehr","5-1-System","4-2-System","W-Annahme","1-2-2-Forecheck","Umbrella (PP)","Box (PK)","4-3-3 Standard","3-3-3-1 Pressing","Kurze Ecke","3-3-Bogen","4-2 Doppelcenter","6:5-Überzahl"]},
"zh-hant":{u:["全場","半場","全場","半場","移動","跑位","切入","傳球","掩護","運球","橡皮擦","復原","清除線條","播放","暫停","重設","存成 PNG","第 {c}/{t} 步","輪轉","飛行門將","冰球 6人制","曲棍球 11人制","三分 6.75 m","三分 7.24 m","已套用 {f}","已儲存 PNG 戰術板","已輪轉一個位置","已清除所有線條","已重設回第 1 步","已切換飛行門將站位","已回到標準五人制"],p:["4-3-3 進攻型","4-4-2 平衡型","3-5-2 三中衛","1-2-1 菱形","2-2 方塊","3-1 中鋒","五外線","牛角戰術","2-3 區域聯防","6-0 防守","5-1 防守","3-2-1 防守","5-1 輪轉","4-2 雙舉球","W 型接發","1-2-2 前場壓迫","傘型以多打少","方塊以少防多","4-3-3 基本","3-3-3-1 壓迫","短角球","3-3 弧形","4-2 雙中鋒","6 打 5"]}
};
const LANGS=[["en","EN"],["ko","한국어"],["ja","日本語"],["es","Español"],["de","Deutsch"],["zh-hant","繁體中文"]];
const PRESETS={soccer:["s433","s442","s352"],futsal:["f121","f22","f31"],basketball:["b5out","bhorns","b23"],handball:["h60","h51","h321"],volleyball:["v51","v42","vw"],hockey_ice:["i122","iumb","ibox"],hockey_field:["fh433","fh3331","fhpc"],"water-polo":["w33","w42","w65"]};
const clone=o=>JSON.parse(JSON.stringify(o)),on=(n,e,f)=>n.addEventListener(e,f),ap=(n,v)=>n.setAttribute("aria-pressed",v?"true":"false");
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;};
const ln=(c,x1,y1,x2,y2)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();};
const ar=(c,x,y,r,a1,a2,fill,ccw)=>{c.beginPath();c.arc(x,y,r,a1,a2,!!ccw);fill?c.fill():c.stroke();};
const parsePts=(s)=>s.split(" ").map((tok)=>{const[x,y,n]=tok.split(",");return[+x/100,+y/100,n];});
function mkP(hs,as,hc,ac,ht,at,gk){
return parsePts(hs).map((c,i)=>({id:"h"+(i+1),team:"home",num:c[2]||String(i+1),x:c[0],y:c[1],fill:i===0&&gk?gk:hc,text:i===0&&gk?"#10161D":(ht||"#FFF")}))
.concat(parsePts(as).map((c,i)=>({id:"a"+(i+1),team:"away",num:c[2]||String(i+1),x:c[0],y:c[1],fill:ac,text:at||"#FFF"})));
}
function mkF(base,b1,d2,d3,b2,b3){
const fs=[{players:clone(base),ball:clone(b1)},{players:clone(base),ball:clone(b2||b1)},{players:clone(base),ball:clone(b3||b2||b1)}];
const ap=(f,d)=>d&&f.players.forEach((p)=>{if(d[p.id]){p.x=Math.max(.04,Math.min(.96,p.x+d[p.id][0]));p.y=Math.max(.06,Math.min(.94,p.y+d[p.id][1]));}});
ap(fs[1],d2);ap(fs[2],d2);ap(fs[2],d3);
return fs;
}
function getSetup(sp,pid,o){
if(sp==="soccer"){
const h=o.sSz==="5v5"?"8,50,1 24,28,4 24,72,5 42,36,8 45,64,9"
:o.sSz==="7v7"?"8,50,1 22,25,2 20,50,4 22,75,3 39,34,8 39,66,10 48,50,9"
:pid==="s442"?"7,50,1 21,16,2 19,38,4 19,62,5 21,84,3 37,18,7 35,40,6 35,60,8 37,82,11 48,38,9 48,62,10"
:pid==="s352"?"7,50,1 20,25,4 18,50,5 20,75,6 34,12,2 34,35,8 31,50,14 34,65,10 34,88,3 48,38,9 48,62,11"
:"7,50,1 21,16,2 19,38,4 19,62,5 21,84,3 33,50,6 38,31,8 38,69,10 48,19,7 51,50,9 48,81,11";
const a=o.sSz==="5v5"?"92,50,1 76,30,4 76,70,5 60,35,7 60,65,10"
:o.sSz==="7v7"?"92,50,1 78,25,2 80,50,4 78,75,3 63,34,6 63,66,8 55,50,9"
:"93,50,1 79,18,2 81,40,4 81,60,5 79,82,3 66,22,7 68,43,6 68,57,8 66,78,11 58,40,9 58,60,10";
return{frames:mkF(mkP(h,a,"#E03A3E","#1D4ED8","#FFF","#FFF","#FACC15"),{x:.42,y:.5},{h7:[.12,-.02],h9:[.11,.04],h2:[.16,-.02],h8:[.1,-.04]},{h7:[.15,.07],h9:[.16,-.04],h2:[.18,.01],h11:[.18,-.08]},{x:.56,y:.22},{x:.77,y:.45}),arrows:[[{type:"pass",x1:.41,y1:.48,x2:.56,y2:.22},{type:"run",x1:.49,y1:.2,x2:.69,y2:.21}],[{type:"run",x1:.62,y1:.54,x2:.77,y2:.46}],[]]};
}
if(sp==="futsal"){
const h=(o.pPl?"54,22,GK ":"9,50,1 ")+(pid==="f22"?"27,28,4 27,72,5 47,28,10 47,72,9":pid==="f31"?"26,50,4 38,18,7 38,82,11 55,50,9":"24,50,4 39,20,7 39,80,10 52,50,9");
return{frames:mkF(mkP(h,"91,50,1 76,34,4 76,66,5 64,24,8 64,76,10","#F05A28","#1E293B","#FFF","#FFF","#FACC15"),{x:.3,y:.5},{h3:[.16,.02],h5:[.12,-.1],h4:[.14,-.04]},{h3:[.18,.12],h5:[.12,.14],h4:[.14,-.12]},{x:.53,y:.23},{x:.73,y:.42}),arrows:[[{type:"pass",x1:.29,y1:.49,x2:.53,y2:.23},{type:"run",x1:.52,y1:.5,x2:.68,y2:.42}],[{type:"pass",x1:.55,y1:.24,x2:.72,y2:.42}],[]]};
}
if(sp==="basketball"){
const[h,a]=pid==="bhorns"?["54,52,1 70,32,4 70,68,5 86,11,2 86,89,3","66,47,1 75,35,4 75,65,5 84,20,2 84,80,3"]
:pid==="b23"?["54,52,1 64,21,2 64,79,3 78,36,4 84,62,5","72,36,1 72,64,2 84,22,3 86,50,5 84,78,4"]
:["54,52,1 66,16,2 66,84,3 86,10,4 86,90,5","66,47,1 74,25,2 74,75,3 83,23,4 83,77,5"];
return{frames:mkF(mkP(h,a,"#C8282D","#1B365D"),{x:.59,y:.57},{h1:[.12,-.16],h2:[.06,.16],h4:[-.04,.1]},{h1:[.12,.04],h2:[.16,-.05],h5:[.02,-.14]},{x:.69,y:.36},{x:.82,y:.44}),arrows:[[{type:"screen",x1:.71,y1:.31,x2:.65,y2:.41},{type:"dribble",x1:.57,y1:.44,x2:.72,y2:.28}],[{type:"pass",x1:.72,y1:.34,x2:.83,y2:.45}],[]]};
}
if(sp==="handball"){
const a=pid==="h51"?"92,50,1 79,20,2 77,38,3 77,62,4 79,80,5 67,50,6 83,30,7"
:pid==="h321"?"92,50,1 80,20,2 77,50,3 80,80,4 71,32,5 71,68,6 64,50,7"
:"92,50,1 82,16,2 79,31,3 78,44,4 78,56,5 79,69,6 82,84,7";
return{frames:mkF(mkP("8,50,1 55,50,CB 60,24,LB 60,76,RB 77,9,LW 77,91,RW 74,45,P",a,"#D93829","#0F766E","#FFF","#FFF","#FACC15"),{x:.57,y:.5},{h2:[.06,-.14],h3:[.08,.2],h7:[.02,.12]},{h3:[.08,.08],h4:[.1,-.14],h6:[.06,-.1]},{x:.66,y:.4},{x:.74,y:.62}),arrows:[[{type:"run",x1:.56,y1:.49,x2:.65,y2:.34},{type:"run",x1:.6,y1:.25,x2:.7,y2:.46}],[{type:"pass",x1:.67,y1:.44,x2:.74,y2:.64}],[]]};
}
if(sp==="volleyball"){
const h=pid==="v42"?"22,76,S1 39,76,OH 39,50,MB 39,24,S2 22,24,OH2 18,50,L"
:pid==="vw"?"20,78,1 38,80,2 38,50,3 28,26,4 19,36,5 25,58,L"
:"20,78,S 39,78,OH1 39,50,MB1 39,22,OPP 20,22,OH2 18,50,L";
const p=mkP(h,"80,22,1 61,22,2 61,50,3 61,78,4 80,78,5 82,50,L","#1B365D","#F8FAFC","#FFF","#10161D");
p[5].fill="#F05A28";p[5].text="#FFF";
return{frames:mkF(p,{x:.19,y:.52},{h1:[.22,-.26],h2:[.06,.04],h3:[.07,-.02]},{h2:[.03,-.06],h4:[.06,-.04]},{x:.43,y:.52},{x:.45,y:.22}),arrows:[[{type:"pass",x1:.2,y1:.52,x2:.43,y2:.52},{type:"run",x1:.21,y1:.76,x2:.42,y2:.52}],[{type:"pass",x1:.43,y1:.52,x2:.45,y2:.22}],[]]};
}
if(sp==="hockey"){
if(o.hMd==="field"){
const h=pid==="fh3331"?"7,50,1 22,26,2 20,50,4 22,74,3 36,22,6 34,50,8 36,78,7 49,20,10 48,50,11 49,80,12 58,50,9"
:pid==="fhpc"?"7,50,1 58,35,4 58,65,5 68,24,7 68,42,8 68,58,10 68,76,11 76,36,9 76,64,12 91,22,2 73,50,6"
:"7,50,1 21,18,2 19,39,4 19,61,5 21,82,3 36,26,6 34,50,8 36,74,10 50,22,7 52,50,9 50,78,11";
return{frames:mkF(mkP(h,"93,50,1 79,20,2 81,40,4 81,60,5 79,80,3 67,26,6 69,50,8 67,74,10 58,24,7 57,50,9 58,76,11","#EAB308","#DC2626","#10161D","#FFF","#F8FAFC"),{x:.38,y:.5},{h9:[.16,-.02],h10:[.18,.02]},{h9:[.14,.06],h10:[.12,-.06]},{x:.62,y:.28},{x:.8,y:.46}),arrows:[[{type:"pass",x1:.38,y1:.5,x2:.62,y2:.28}],[],[]]};
}
const h=pid==="iumb"?"11,50,G 64,50,QB 72,19,LW 72,81,RW 78,50,C 86,50,NET"
:pid==="ibox"?"11,50,G 24,35,LD 24,65,RD 36,33,F1 36,67,F2 50,50,C"
:"11,50,G 29,32,LD 29,68,RD 46,26,LW 46,74,RW 57,50,C";
return{frames:mkF(mkP(h,"89,50,G 77,34,LD 77,66,RD 67,28,LW 67,72,RW 62,50,C","#B91C1C","#0F294A","#FFF","#FFF","#FACC15"),{x:.6,y:.48},{h3:[.12,-.02],h5:[.1,.04],h6:[.14,-.04]},{h3:[.06,.16],h6:[.1,.04]},{x:.73,y:.23},{x:.82,y:.47}),arrows:[[{type:"pass",x1:.61,y1:.48,x2:.74,y2:.24},{type:"run",x1:.6,y1:.5,x2:.8,y2:.46}],[],[]]};
}
const a=pid==="w65"?"92,50,1 78,26,2 75,44,3 75,56,4 78,74,5 84,38,6":"92,50,1 80,22,2 77,38,3 77,62,4 80,78,5 83,50,6 68,50,7";
const h=pid==="w42"?"8,50,1 58,32,2 58,68,3 70,14,4 70,86,5 78,39,6 78,61,7"
:pid==="w65"?"8,50,1 64,25,2 64,50,3 64,75,4 84,16,5 84,50,6 84,84,7"
:"8,50,1 59,50,2 64,22,3 64,78,4 79,14,5 79,86,6 77,50,C";
const wp=mkP(h,a,"#F8FAFC","#1E3A8A","#10161D","#FFF","#E03A3E");wp[0].text="#FFF";
return{frames:mkF(wp,{x:.61,y:.5},{h3:[.06,-.05],h5:[.05,.08],h7:[.03,-.04]},{h5:[.04,.1],h4:[.08,-.08]},{x:.71,y:.2},{x:.82,y:.46}),arrows:[[{type:"pass",x1:.6,y1:.49,x2:.72,y2:.2},{type:"run",x1:.78,y1:.16,x2:.84,y2:.34}],[],[]]};
}
function initBoard(root){
const sport=root.getAttribute("data-sport")||"soccer";
let lang=root.getAttribute("data-lang")||"en";
if(!L[lang])lang="en";
const st={
sport,lang,half:sport==="basketball"||sport==="handball",hMd:"ice",sSz:"11v11",
arc3pt:"6.75",pPl:false,preset:sport==="hockey"?PRESETS.hockey_ice[0]:PRESETS[sport][0],
step:0,tool:"move",playing:false,speed:1,prog:0,frames:[],arrows:[[],[],[]],undo:[],
drag:null,dragType:"mouse",draft:null
};
const t=(k)=>{const i=UK.indexOf(k);return(L[st.lang]||L.en).u[i]||L.en.u[i]||k;};
const pLbl=(pid)=>{const i=PK.indexOf(pid);return(L[st.lang]||L.en).p[i]||L.en.p[i]||pid;};
const pList=()=>st.sport==="hockey"?(st.hMd==="field"?PRESETS.hockey_field:PRESETS.hockey_ice):PRESETS[st.sport];
const shell=el("div","ps-board-shell"),top=el("div","ps-board-topbar"),lGrp=el("div","ps-board-group"),rGrp=el("div","ps-board-group");
const preSeg=el("div","ps-seg"),spWrap=el("div","ps-board-group"),viewSeg=el("div","ps-seg");
preSeg.setAttribute("role","group");
const bFull=el("button","ps-seg-btn"),bHalf=el("button","ps-seg-btn"),bPng=el("button","ps-action-btn ps-action-btn--orange");
bFull.type=bHalf.type=bPng.type="button";
const langSel=el("select","ps-lang-select");langSel.setAttribute("aria-label","Board language");
LANGS.forEach(([v,lb])=>{const o=el("option","",lb);o.value=v;if(v===st.lang)o.selected=true;langSel.appendChild(o);});
lGrp.append(preSeg,spWrap);viewSeg.append(bFull,bHalf);rGrp.append(viewSeg,langSel,bPng);top.append(lGrp,rGrp);
const stage=el("div","ps-canvas-stage"),wrap=el("div","ps-canvas-wrap"),canvas=el("canvas","ps-board-canvas"),toast=el("div","ps-toast");
toast.setAttribute("role","status");toast.setAttribute("aria-live","polite");
wrap.append(canvas,toast);stage.appendChild(wrap);
const dock=el("div","ps-board-dock"),row1=el("div","ps-dock-row"),stepPill=el("div","ps-step-pill"),playGrp=el("div","ps-board-group");
const stepBtns=[0,1,2].map((i)=>{const b=el("button","ps-step-btn",String(i+1));b.type="button";stepPill.appendChild(b);return b;});
const stepMeta=el("span","ps-step-meta tabular");stepPill.appendChild(stepMeta);
const bPlay=el("button","ps-action-btn ps-action-btn--orange"),bSpd=el("button","ps-action-btn tabular","1x"),bRst=el("button","ps-action-btn");
bPlay.type=bSpd.type=bRst.type="button";
playGrp.append(bPlay,bSpd,bRst);row1.append(stepPill,playGrp);
const row2=el("div","ps-dock-row"),tDock=el("div","ps-tool-dock"),editGrp=el("div","ps-board-group"),tBtns={};
[["move","✥","move"],["run","→",sport==="basketball"?"cut":"run"],["pass","⇢","pass"],["screen","┴","screen"],["dribble","∿","dribble"],["erase","⌫","erase"]].forEach(([id,gl,key])=>{
const b=el("button","ps-tool-btn"),g=el("span","ps-tool-glyph",gl),lb=el("span","ps-tool-lbl");
b.type="button";g.setAttribute("aria-hidden","true");b.append(g,lb);tDock.appendChild(b);
tBtns[id]={btn:b,lbl:lb,key};
});
const bUndo=el("button","ps-action-btn"),bClr=el("button","ps-action-btn");bUndo.type=bClr.type="button";
editGrp.append(bUndo,bClr);row2.append(tDock,editGrp);dock.append(row1,row2);
shell.append(top,stage,dock);root.appendChild(shell);
let tTimer=null,rafId=null,lastTs=0;
const shT=(m)=>{toast.textContent=m;toast.classList.add("is-visible");clearTimeout(tTimer);tTimer=setTimeout(()=>toast.classList.remove("is-visible"),2100);};
const pUn=()=>{st.undo.push({step:st.step,f:clone(st.frames[st.step]),a:clone(st.arrows[st.step])});if(st.undo.length>24)st.undo.shift();};
const stopPlay=()=>{st.playing=false;if(rafId)cancelAnimationFrame(rafId);rafId=null;updateUi();};
function ldP(pid,silent){
st.preset=pid;stopPlay();
const s=getSetup(st.sport,pid,st);
st.frames=s.frames;st.arrows=s.arrows;st.step=0;st.undo=[];
updateUi();draw();
if(!silent)shT(t("tPre").replace("{f}",pLbl(pid)));
}
function mkSp(){
while(preSeg.firstChild)preSeg.removeChild(preSeg.firstChild);
pList().forEach((pid)=>{
const b=el("button","ps-seg-btn",pLbl(pid));b.type="button";
ap(b,st.preset===pid);
on(b,"click",()=>ldP(pid,false));
preSeg.appendChild(b);
});
while(spWrap.firstChild)spWrap.removeChild(spWrap.firstChild);
if(st.sport==="soccer"){
const sg=el("div","ps-seg");
["11v11","7v7","5v5"].forEach((sz)=>{
const b=el("button","ps-seg-btn tabular",sz);b.type="button";ap(b,st.sSz===sz);
on(b,"click",()=>{st.sSz=sz;ldP(st.preset,true);shT(sz);});
sg.appendChild(b);
});
spWrap.appendChild(sg);
}else if(st.sport==="futsal"){
const b=el("button","ps-action-btn ps-action-btn--special",t("pPl"));b.type="button";ap(b,st.pPl);
on(b,"click",()=>{st.pPl=!st.pPl;ldP(st.preset,true);shT(t(st.pPl?"tPP1":"tPP0"));});
spWrap.appendChild(b);
}else if(st.sport==="basketball"){
const b=el("button","ps-action-btn ps-action-btn--special tabular",t(st.arc3pt==="6.75"?"arc675":"arc724"));b.type="button";ap(b,st.arc3pt==="7.24");
on(b,"click",()=>{st.arc3pt=st.arc3pt==="6.75"?"7.24":"6.75";updateUi();draw();shT(t(st.arc3pt==="6.75"?"arc675":"arc724"));});
spWrap.appendChild(b);
}else if(st.sport==="volleyball"){
const b=el("button","ps-action-btn ps-action-btn--special","↻ "+t("rotate"));b.type="button";
on(b,"click",()=>{
stopPlay();pUn();
const hm=st.frames[st.step].players.filter((p)=>p.team==="home");
if(hm.length===6){const co=hm.map((p)=>[p.x,p.y]);hm.forEach((p,i)=>{p.x=co[(i+1)%6][0];p.y=co[(i+1)%6][1];});}
draw();shT(t("tRot"));
});
spWrap.appendChild(b);
}else if(st.sport==="hockey"){
const sg=el("div","ps-seg");
[["ice","ice",PRESETS.hockey_ice[0]],["field","field",PRESETS.hockey_field[0]]].forEach(([m,key,defP])=>{
const b=el("button","ps-seg-btn",t(key));b.type="button";ap(b,st.hMd===m);
on(b,"click",()=>{if(st.hMd!==m){st.hMd=m;ldP(defP,false);}});
sg.appendChild(b);
});
spWrap.appendChild(sg);
}
}
function updateUi(){
bFull.textContent=t(st.sport==="soccer"?"fullP":"full");bHalf.textContent=t(st.sport==="soccer"?"halfP":"half");
bFull.setAttribute("aria-pressed",st.half?"false":"true");ap(bHalf,st.half);
wrap.classList.toggle("is-half",st.half);
bPng.textContent="↓ "+t("png");bPlay.textContent=st.playing?"❚❚ "+t("pause"):"▶ "+t("play");
bSpd.textContent=st.speed+"x";bRst.textContent="↺ "+t("reset");bUndo.textContent="↩ "+t("undo");bClr.textContent=t("clear");
stepBtns.forEach((b,i)=>ap(b,!st.playing&&st.step===i));
stepMeta.textContent=t("stepOf").replace("{c}",String(st.playing?Math.min(3,Math.floor(st.prog)+1):st.step+1)).replace("{t}","3");
Object.keys(tBtns).forEach((k)=>{tBtns[k].lbl.textContent=t(tBtns[k].key);ap(tBtns[k].btn,st.tool===k);});
canvas.classList.toggle("is-drawing",st.tool!=="move");
mkSp();
}
const bounds=()=>st.half?[.40,1.02]:[0,1];
const toC=(nx,ny,w,h)=>{const px=w*.045,py=h*.065,[x0,x1]=bounds();return{x:px+((nx-x0)/(x1-x0))*(w-px*2),y:py+ny*(h-py*2)};};
const toN=(cx,cy,w,h)=>{const px=w*.045,py=h*.065,[x0,x1]=bounds();return{x:Math.max(.02,Math.min(.98,x0+((cx-px)/(w-px*2))*(x1-x0))),y:Math.max(.03,Math.min(.97,(cy-py)/(h-py*2)))};};
function drawCourt(ctx,w,h){
const p0=toC(0,0,w,h),p1=toC(1,1,w,h),rx=p0.x,ry=p0.y,rw=p1.x-rx,rh=p1.y-ry;
const X=(u)=>rx+rw*u,Y=(v)=>ry+rh*v,cy=Y(.5);
const sf=st.sport==="hockey"?(st.hMd==="field"?"field-hockey":"ice-hockey"):st.sport;
ctx.save();
if(sf==="soccer"){
ctx.fillStyle="#14472B";ctx.fillRect(0,0,w,h);
for(let i=0;i<10;i++){ctx.fillStyle=i%2?"#1F6A3F":"#1B5E38";ctx.fillRect(X(i/10),ry,rw/10+1,rh);}
ctx.strokeStyle="rgba(244,247,242,.92)";ctx.lineWidth=Math.max(2,w*.0024);
ctx.strokeRect(rx,ry,rw,rh);ln(ctx,X(.5),ry,X(.5),ry+rh);ar(ctx,X(.5),cy,rh*.145,0,PI*2);
const pw=rw*.155,ph=rh*.58,gw=rw*.055,gh=rh*.27;
ctx.strokeRect(rx,cy-ph/2,pw,ph);ctx.strokeRect(X(1)-pw,cy-ph/2,pw,ph);
ctx.strokeRect(rx,cy-gh/2,gw,gh);ctx.strokeRect(X(1)-gw,cy-gh/2,gw,gh);
ar(ctx,X(.11),cy,rh*.14,-.64,.64);ar(ctx,X(.89),cy,rh*.14,PI-.64,PI+.64);
ctx.fillStyle="rgba(245,247,242,.16)";ctx.fillRect(rx-rw*.018,Y(.42),rw*.018,rh*.16);ctx.fillRect(X(1),Y(.42),rw*.018,rh*.16);
}else if(sf==="futsal"){
ctx.fillStyle="#154164";ctx.fillRect(0,0,w,h);ctx.fillStyle="#1E5C8A";ctx.fillRect(rx,ry,rw,rh);
ctx.fillStyle="#266EA3";ar(ctx,rx,cy,rh*.3,-PI/2,PI/2,true);ar(ctx,X(1),cy,rh*.3,PI/2,PI*1.5,true);
ctx.strokeStyle="rgba(244,247,242,.95)";ctx.lineWidth=Math.max(2,w*.0025);
ctx.strokeRect(rx,ry,rw,rh);ln(ctx,X(.5),ry,X(.5),ry+rh);ar(ctx,X(.5),cy,rh*.15,0,PI*2);
ar(ctx,rx,cy,rh*.3,-PI/2,PI/2);ar(ctx,X(1),cy,rh*.3,PI/2,PI*1.5);
ctx.fillStyle="#FFF";[.15,.25,.75,.85].forEach((s)=>ar(ctx,X(s),cy,3.2,0,PI*2,true));
}else if(sf==="basketball"){
ctx.fillStyle="#8C6239";ctx.fillRect(0,0,w,h);ctx.fillStyle="#CFA168";ctx.fillRect(rx,ry,rw,rh);
ctx.fillStyle="#C5945A";for(let i=0;i<14;i+=2)ctx.fillRect(rx,Y(i/14),rw,rh/14);
const kw=rw*.19,kh=rh*.33;
ctx.fillStyle="rgba(169,68,42,.88)";ctx.fillRect(rx,cy-kh/2,kw,kh);ctx.fillRect(X(1)-kw,cy-kh/2,kw,kh);
ctx.strokeStyle="#FFF";ctx.lineWidth=Math.max(2,w*.0025);
ctx.strokeRect(rx,ry,rw,rh);ctx.strokeRect(rx,cy-kh/2,kw,kh);ctx.strokeRect(X(1)-kw,cy-kh/2,kw,kh);
ln(ctx,X(.5),ry,X(.5),ry+rh);ar(ctx,X(.5),cy,rh*.125,0,PI*2);
ar(ctx,rx+kw,cy,kh*.37,0,PI*2);ar(ctx,X(1)-kw,cy,kh*.37,0,PI*2);
const r3=st.arc3pt==="7.24"?rh*.42:rh*.38,dy=rh*.43,ang=Math.asin(Math.min(.97,dy/r3)),dx=Math.cos(ang)*r3;
ctx.beginPath();ctx.moveTo(rx,cy-r3*Math.sin(ang));ctx.lineTo(X(.055)+dx,cy-r3*Math.sin(ang));ctx.arc(X(.055),cy,r3,-ang,ang);ctx.lineTo(rx,cy+r3*Math.sin(ang));ctx.stroke();
ctx.beginPath();ctx.moveTo(X(1),cy-r3*Math.sin(ang));ctx.lineTo(X(.945)-dx,cy-r3*Math.sin(ang));ctx.arc(X(.945),cy,r3,PI+ang,PI-ang,true);ctx.lineTo(X(1),cy+r3*Math.sin(ang));ctx.stroke();
ctx.strokeStyle="#F05A28";ctx.lineWidth=3;ar(ctx,X(.055),cy,rh*.022,0,PI*2);ar(ctx,X(.945),cy,rh*.022,0,PI*2);
}else if(sf==="handball"){
ctx.fillStyle="#184B78";ctx.fillRect(0,0,w,h);ctx.fillStyle="#1D649C";ctx.fillRect(rx,ry,rw,rh);
const r6=rh*.3,r9=rh*.44;
ctx.fillStyle="rgba(217,130,43,.88)";ar(ctx,rx,cy,r6,-PI/2,PI/2,true);ar(ctx,X(1),cy,r6,PI/2,PI*1.5,true);
ctx.strokeStyle="#FFF";ctx.lineWidth=Math.max(2,w*.0025);
ctx.strokeRect(rx,ry,rw,rh);ln(ctx,X(.5),ry,X(.5),ry+rh);
ar(ctx,rx,cy,r6,-PI/2,PI/2);ar(ctx,X(1),cy,r6,PI/2,PI*1.5);
ctx.save();ctx.beginPath();ctx.rect(rx,ry,rw,rh);ctx.clip();ctx.setLineDash([8,7]);ar(ctx,rx,cy,r9,-PI/2,PI/2);ar(ctx,X(1),cy,r9,PI/2,PI*1.5);ctx.restore();
ln(ctx,X(.175),Y(.47),X(.175),Y(.53));ln(ctx,X(.825),Y(.47),X(.825),Y(.53));
}else if(sf==="volleyball"){
ctx.fillStyle="#1E6091";ctx.fillRect(0,0,w,h);ctx.fillStyle="#D68042";ctx.fillRect(rx,ry,rw,rh);
ctx.fillStyle="#C46F33";ctx.fillRect(X(.333),ry,rw*.334,rh);
ctx.strokeStyle="#FFF";ctx.lineWidth=Math.max(2,w*.0026);
ctx.strokeRect(rx,ry,rw,rh);ln(ctx,X(.333),ry,X(.333),ry+rh);ln(ctx,X(.667),ry,X(.667),ry+rh);
ctx.lineWidth=Math.max(4,w*.005);ln(ctx,X(.5),Y(-.04),X(.5),Y(1.04));
}else if(sf==="ice-hockey"){
ctx.fillStyle="#0F2334";ctx.fillRect(0,0,w,h);
const rad=rh*.22;ctx.fillStyle="#E8F3FA";ctx.beginPath();ctx.roundRect(rx,ry,rw,rh,rad);ctx.fill();
ctx.save();ctx.clip();
ctx.strokeStyle="#C8282D";ctx.lineWidth=2.4;ln(ctx,X(.09),ry,X(.09),ry+rh);ln(ctx,X(.91),ry,X(.91),ry+rh);
ctx.lineWidth=4;ln(ctx,X(.5),ry,X(.5),ry+rh);
ctx.strokeStyle="#1D5BB8";ctx.lineWidth=4.5;ln(ctx,X(.34),ry,X(.34),ry+rh);ln(ctx,X(.66),ry,X(.66),ry+rh);
ctx.fillStyle="rgba(147,197,253,.72)";ar(ctx,X(.09),cy,rh*.09,-PI/2,PI/2,true);ar(ctx,X(.91),cy,rh*.09,PI/2,PI*1.5,true);
ctx.strokeStyle="#C8282D";ctx.lineWidth=2;[[.2,.26],[.2,.74],[.8,.26],[.8,.74]].forEach(([x,y])=>ar(ctx,X(x),Y(y),rh*.13,0,PI*2));
ctx.strokeStyle="#1D5BB8";ar(ctx,X(.5),cy,rh*.13,0,PI*2);
ctx.restore();ctx.strokeStyle="#1E293B";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(rx,ry,rw,rh,rad);ctx.stroke();
}else if(sf==="field-hockey"){
ctx.fillStyle="#16537E";ctx.fillRect(0,0,w,h);ctx.fillStyle="#1A6FA8";ctx.fillRect(rx,ry,rw,rh);
ctx.fillStyle="#1E82C4";ar(ctx,rx,cy,rh*.27,-PI/2,PI/2,true);ar(ctx,X(1),cy,rh*.27,PI/2,PI*1.5,true);
ctx.strokeStyle="#FFF";ctx.lineWidth=Math.max(2,w*.0024);ctx.strokeRect(rx,ry,rw,rh);
[.25,.5,.75].forEach((x)=>ln(ctx,X(x),ry,X(x),ry+rh));
ar(ctx,rx,cy,rh*.27,-PI/2,PI/2);ar(ctx,X(1),cy,rh*.27,PI/2,PI*1.5);
ctx.save();ctx.setLineDash([6,6]);ar(ctx,rx,cy,rh*.36,-PI/2,PI/2);ar(ctx,X(1),cy,rh*.36,PI/2,PI*1.5);ctx.restore();
}else{
ctx.fillStyle="#094D70";ctx.fillRect(0,0,w,h);ctx.fillStyle="#0E6E9E";ctx.fillRect(rx,ry,rw,rh);
ctx.fillStyle="#127CB0";for(let i=0;i<8;i+=2)ctx.fillRect(rx,Y(i/8),rw,rh/8);
ctx.strokeStyle="rgba(255,255,255,.88)";ctx.lineWidth=2.4;ctx.strokeRect(rx,ry,rw,rh);ln(ctx,X(.5),ry,X(.5),ry+rh);
ctx.strokeStyle="#E03A3E";ctx.lineWidth=3;[.08,.92].forEach((x)=>ln(ctx,X(x),ry,X(x),ry+rh));
ctx.strokeStyle="#FACC15";[.19,.81].forEach((x)=>ln(ctx,X(x),ry,X(x),ry+rh));
ctx.strokeStyle="#22C55E";ctx.lineWidth=2.5;[.24,.76].forEach((x)=>{ln(ctx,X(x),ry,X(x),Y(.08));ln(ctx,X(x),Y(.92),X(x),ry+rh);});
ctx.fillStyle="rgba(255,255,255,.25)";ctx.fillRect(rx-rw*.016,Y(.4),rw*.016,rh*.2);ctx.fillRect(X(1),Y(.4),rw*.016,rh*.2);
}
ctx.restore();
}
function drawHead(c,x,y,a,s){
c.beginPath();c.moveTo(x,y);c.lineTo(x-s*Math.cos(a-.45),y-s*Math.sin(a-.45));c.lineTo(x-s*Math.cos(a+.45),y-s*Math.sin(a+.45));c.closePath();c.fill();
}
function drawArrow(ctx,a,w,h,ice,pts,r){
let p1=toC(a.x1,a.y1,w,h),p2=toC(a.x2,a.y2,w,h),dx=p2.x-p1.x,dy=p2.y-p1.y,len=Math.hypot(dx,dy);
if(len<6)return;
const ux=dx/len,uy=dy/len,pad=(r||14)+4;
if(pts){
if(pts.some(p=>Math.hypot(p.x-p1.x,p.y-p1.y)<pad+8)){p1={x:p1.x+ux*pad,y:p1.y+uy*pad};}
if(pts.some(p=>Math.hypot(p.x-p2.x,p.y-p2.y)<pad+8)){p2={x:p2.x-ux*pad,y:p2.y-uy*pad};}
dx=p2.x-p1.x;dy=p2.y-p1.y;len=Math.hypot(dx,dy);
if(len<10)return;
}
const ang=Math.atan2(dy,dx),lw=Math.max(2.6,w*.0038);
ctx.save();ctx.lineCap="round";ctx.lineJoin="round";ctx.lineWidth=lw;
if(a.type==="run"){ctx.strokeStyle=ctx.fillStyle="#F05A28";ln(ctx,p1.x,p1.y,p2.x,p2.y);drawHead(ctx,p2.x,p2.y,ang,lw*3.4);}
else if(a.type==="pass"){ctx.strokeStyle=ctx.fillStyle=ice?"#0F294A":"#FFF";ctx.setLineDash([8,6]);ln(ctx,p1.x,p1.y,p2.x,p2.y);ctx.setLineDash([]);drawHead(ctx,p2.x,p2.y,ang,lw*3.2);}
else if(a.type==="screen"){ctx.strokeStyle=ice?"#1D5BB8":"#FACC15";ctx.lineWidth=lw*1.15;ln(ctx,p1.x,p1.y,p2.x,p2.y);const b=lw*4.2;ln(ctx,p2.x-Math.sin(ang)*b,p2.y+Math.cos(ang)*b,p2.x+Math.sin(ang)*b,p2.y-Math.cos(ang)*b);}
else if(a.type==="dribble"){
ctx.strokeStyle=ctx.fillStyle=ice?"#0F766E":"#38BDF8";
const n=Math.max(8,Math.floor(len/8));ctx.beginPath();
for(let i=0;i<=n;i++){
const f=i/n,wv=Math.sin(f*PI*(len/14))*(i===0||i===n?0:5);
const x=p1.x+dx*f-Math.sin(ang)*wv,y=p1.y+dy*f+Math.cos(ang)*wv;
i?ctx.lineTo(x,y):ctx.moveTo(x,y);
}
ctx.stroke();drawHead(ctx,p2.x,p2.y,ang,lw*3.1);
}
ctx.restore();
}
function curFrame(){
if(!st.playing)return st.frames[st.step];
const i0=Math.min(1,Math.floor(st.prog)),i1=Math.min(2,i0+1),r=st.prog-i0,e=r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2;
const a=st.frames[i0],b=st.frames[i1];
return{players:a.players.map((pa,i)=>{const pb=b.players[i]||pa;return{...pa,x:pa.x+(pb.x-pa.x)*e,y:pa.y+(pb.y-pa.y)*e};}),ball:{x:a.ball.x+(b.ball.x-a.ball.x)*e,y:a.ball.y+(b.ball.y-a.ball.y)*e}};
}
function renderScene(ctx,w,h,exp){
const ice=st.sport==="hockey"&&st.hMd==="ice";
drawCourt(ctx,w,h);
if(!st.playing&&st.step>0){
const pr=st.frames[st.step-1],cu=st.frames[st.step];
ctx.save();ctx.strokeStyle=ice?"rgba(15,41,74,.22)":"rgba(255,255,255,.25)";ctx.setLineDash([4,5]);ctx.lineWidth=1.6;
cu.players.forEach((p,i)=>{const pp=pr.players[i];if(Math.hypot(p.x-pp.x,p.y-pp.y)>.015){const g1=toC(pp.x,pp.y,w,h),g2=toC(p.x,p.y,w,h);ln(ctx,g1.x,g1.y,g2.x,g2.y);}});
ctx.restore();
}
const f=curFrame(),r=Math.max(12,Math.min(20,w*(st.half?.023:.019)));
const pts=f.players.map(pl=>toC(pl.x,pl.y,w,h));
f.players.forEach((pl,idx)=>{
const pos=pts[idx],lift=!exp&&st.drag===pl.id&&st.dragType==="touch"?-28:0;
if(lift){ctx.save();ctx.strokeStyle="#F05A28";ctx.lineWidth=2;ar(ctx,pos.x,pos.y,7,0,PI*2);ln(ctx,pos.x-11,pos.y,pos.x+11,pos.y);ln(ctx,pos.x,pos.y-11,pos.x,pos.y+11);ctx.restore();}
ctx.save();ctx.shadowColor="rgba(0,0,0,.36)";ctx.shadowBlur=6;ctx.shadowOffsetY=2;
ctx.fillStyle=pl.fill;ar(ctx,pos.x,pos.y+lift,r,0,PI*2,true);
ctx.shadowColor="transparent";ctx.strokeStyle="#FFF";ctx.lineWidth=2.2;ctx.stroke();
ctx.fillStyle=pl.text;ctx.font="800 "+Math.round(r*(pl.num.length>2?.72:.96))+'px "Barlow Condensed","DM Sans",sans-serif';
ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(pl.num,pos.x,pos.y+lift+.5);ctx.restore();
});
const as=st.playing?Math.min(2,Math.floor(st.prog)):st.step;
(st.arrows[as]||[]).forEach((a)=>drawArrow(ctx,a,w,h,ice,pts,r));
if(st.draft)drawArrow(ctx,st.draft,w,h,ice,pts,r);
const bp=toC(f.ball.x,f.ball.y,w,h),br=Math.max(7.5,r*.54),bl=!exp&&st.drag==="ball"&&st.dragType==="touch"?-24:0;
ctx.save();ctx.shadowColor="rgba(0,0,0,.42)";ctx.shadowBlur=5;ctx.shadowOffsetY=2;
ctx.fillStyle=st.sport==="basketball"?"#F05A28":st.sport==="water-polo"?"#FACC15":ice?"#0B1218":"#FFF";
ar(ctx,bp.x,bp.y+bl,br,0,PI*2,true);
ctx.shadowColor="transparent";ctx.strokeStyle=ice?"#FFF":"#10161D";ctx.lineWidth=1.8;ctx.stroke();ctx.restore();
}
function draw(){
const rc=canvas.getBoundingClientRect();if(!rc.width||!rc.height)return;
const dpr=Math.min(2.5,window.devicePixelRatio||1),cw=Math.round(rc.width*dpr),ch=Math.round(rc.height*dpr);
if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;}
const ctx=canvas.getContext("2d");ctx.save();ctx.scale(dpr,dpr);renderScene(ctx,rc.width,rc.height,false);ctx.restore();
}
const ptPos=(e)=>{const rc=canvas.getBoundingClientRect();return{x:e.clientX-rc.left,y:e.clientY-rc.top,w:rc.width,h:rc.height};};
const distSeg=(px,py,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy;if(!l2)return Math.hypot(px-x1,py-y1);const u=Math.max(0,Math.min(1,((px-x1)*dx+(py-y1)*dy)/l2));return Math.hypot(px-(x1+u*dx),py-(y1+u*dy));};
canvas.addEventListener("pointerdown",(e)=>{
if(st.playing)stopPlay();
const pt=ptPos(e);canvas.setPointerCapture(e.pointerId);
if(st.tool==="erase"){
const arr=st.arrows[st.step];
for(let i=arr.length-1;i>=0;i--){const a1=toC(arr[i].x1,arr[i].y1,pt.w,pt.h),a2=toC(arr[i].x2,arr[i].y2,pt.w,pt.h);if(distSeg(pt.x,pt.y,a1.x,a1.y,a2.x,a2.y)<=16){pUn();arr.splice(i,1);draw();break;}}
return;
}
if(st.tool==="move"){
const f=st.frames[st.step],bp=toC(f.ball.x,f.ball.y,pt.w,pt.h);
let hit=Math.hypot(pt.x-bp.x,pt.y-bp.y)<=19?"ball":null,bd=26;
if(!hit)for(let i=f.players.length-1;i>=0;i--){const pos=toC(f.players[i].x,f.players[i].y,pt.w,pt.h),d=Math.hypot(pt.x-pos.x,pt.y-pos.y);if(d<bd){bd=d;hit=f.players[i].id;}}
if(hit){pUn();st.drag=hit;st.dragType=e.pointerType||"mouse";canvas.classList.add("is-dragging");draw();}
return;
}
const c=toN(pt.x,pt.y,pt.w,pt.h);st.draft={type:st.tool,x1:c.x,y1:c.y,x2:c.x,y2:c.y};draw();
});
canvas.addEventListener("pointermove",(e)=>{
if(!st.drag&&!st.draft)return;
const pt=ptPos(e),c=toN(pt.x,pt.y,pt.w,pt.h);
if(st.drag){
const f=st.frames[st.step];
if(st.drag==="ball"){f.ball.x=c.x;f.ball.y=c.y;}
else{const pl=f.players.find((p)=>p.id===st.drag);if(pl){pl.x=c.x;pl.y=c.y;}}
draw();
}else{st.draft.x2=c.x;st.draft.y2=c.y;draw();}
});
const endPtr=()=>{
if(st.drag){st.drag=null;canvas.classList.remove("is-dragging");draw();}
if(st.draft){if(Math.hypot(st.draft.x2-st.draft.x1,st.draft.y2-st.draft.y1)>.018){pUn();st.arrows[st.step].push(st.draft);}st.draft=null;draw();}
};
canvas.addEventListener("pointerup",endPtr);canvas.addEventListener("pointercancel",endPtr);
function tick(ts){
if(!st.playing)return;
if(!lastTs)lastTs=ts;
st.prog+=((ts-lastTs)/1000)*.72*st.speed;lastTs=ts;
if(st.prog>=2){st.prog=2;draw();st.step=2;stopPlay();return;}
stepMeta.textContent=t("stepOf").replace("{c}",String(Math.min(3,Math.floor(st.prog)+1))).replace("{t}","3");
draw();rafId=requestAnimationFrame(tick);
}
on(bFull,"click",()=>{if(st.half){st.half=false;updateUi();draw();}});
on(bHalf,"click",()=>{if(!st.half){st.half=true;updateUi();draw();}});
langSel.addEventListener("change",()=>{st.lang=langSel.value;updateUi();draw();});
stepBtns.forEach((b,i)=>on(b,"click",()=>{stopPlay();st.step=i;updateUi();draw();}));
on(bPlay,"click",()=>{if(st.playing)return stopPlay();st.playing=true;st.prog=0;lastTs=0;updateUi();rafId=requestAnimationFrame(tick);});
on(bSpd,"click",()=>{st.speed=st.speed===1?1.5:(st.speed===1.5?.5:1);updateUi();});
on(bRst,"click",()=>{ldP(st.preset,true);shT(t("tRst"));});
Object.keys(tBtns).forEach((id)=>on(tBtns[id].btn,"click",()=>{st.tool=id;updateUi();}));
on(bUndo,"click",()=>{if(!st.undo.length)return;stopPlay();const s=st.undo.pop();st.step=s.step;st.frames[s.step]=s.f;st.arrows[s.step]=s.a;updateUi();draw();});
on(bClr,"click",()=>{stopPlay();pUn();st.arrows[st.step]=[];draw();shT(t("tClr"));});
on(bPng,"click",()=>{
const ow=1600,bh=st.half?1140:980,bar=58,off=document.createElement("canvas");
off.width=ow;off.height=bh+bar;
const oc=off.getContext("2d");renderScene(oc,ow,bh,true);
oc.fillStyle="#0B1218";oc.fillRect(0,bh,ow,bar);oc.fillStyle="#F05A28";oc.fillRect(0,bh,ow,3);
oc.fillStyle="#F5F7F2";oc.font='700 22px "DM Sans",-apple-system,sans-serif';oc.textAlign="right";oc.textBaseline="middle";
oc.fillText(WATERMARK,ow-28,bh+bar*.5+1);
oc.textAlign="left";oc.fillStyle="#9EB0BF";oc.font='700 22px "Barlow Condensed","DM Sans",sans-serif';
oc.fillText(pLbl(st.preset)+"  |  "+t("stepOf").replace("{c}",String(st.step+1)).replace("{t}","3"),28,bh+bar*.5+1);
const a=document.createElement("a");a.download="playslate-"+st.sport+"-board.png";a.href=off.toDataURL("image/png");
document.body.appendChild(a);a.click();document.body.removeChild(a);shT(t("tPng"));
});
if(typeof ResizeObserver!=="undefined")new ResizeObserver(draw).observe(wrap);else window.addEventListener("resize",draw);
ldP(st.preset,true);
}
document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll("[data-playslate-board]").forEach(initBoard);});
})();
