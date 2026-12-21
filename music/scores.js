// Pocket Jam • Seven arrangements and vocal cues. See README.md in this folder.
// Each shape lists string/fret pairs in index, middle, ring, little finger order.
const shapes={C:[21,42,53],G6:[0,0,63],Am:[21,42,32],Cmaj7:[0,42,53],Fmaj7:[21,32,43]}
// gods defeat you. 125 BPM, 62 measures. The right hand traces
// the sung line, then the whistle two octaves down and the two humming registers.
Object.assign(shapes,{Gs:[0,52,63,23],Dm:[11,32,23]})
const godsChords={
 C:[36,'532','42','32','321',60],Fmaj7:[41,'432','32','21','321',60],
 Gs:[43,'632','42','32','432',62],Am:[45,'532','42','31','321',60],
 Dm:[38,'432','32','21','321',62]
}
const godsTune={
 9:'560 660',
 10:'060 164 264 364 464 562 669 760',11:'064 165 265 364 464 565 669',
 12:'067 267 364 469 567 667',13:'165 264 364 465 564 665 767',
 14:'060 164 260 364 464 564 667',15:'065 164 265 362 465 564 669',
 16:'067 267 367 471 571 671 767',17:'065 164 265 464 562 664 765',
 18:'064 165 371 469 572 669 769',19:'171 272 472 572 672 771',
 20:'167 267 367 562 662 764',21:'062 162 264 364 562 662 767',
 22:'060 160 264 367 470 572 769',
 23:'070 172 272 372 472 572 672 770',24:'071 269 470 574 674 777',
 25:'074 174 277 377 477 574 674 777',26:'074 172 272 371 660 760',
 27:'062 164 264 364 464 564 669 765',28:'169 265 365 465 564 669',
 29:'067 167 267 365 467 569 671 772',30:'162 265 364 462 565 665 767',
 31:'064 164 262 364 464 564 667',32:'067 165 264 365 464 565 669',
 33:'067 267 367 469 571 672 771',34:'167 265 365 467 564 665 762',
 35:'062 164 262 364 464',
 36:'164 267 369 469 571 672 769',37:'067 267 365 462 560 660',
 38:'062 462 560 662',39:'064 472 571 669 770',
 40:'069 272 371 472 569 667',41:'067 462 564 662 760',42:'062 462 560 662'
}
function percussionScore(){
 for(let i=extra.length-1;i>=0;i--)if(extra[i].part===1)extra.splice(i,1)
 tracks[0].length=tracks[1].length=0
 if(song===9)return sideDrums()
 if(song===8)return waveDrums()
 if(song===7)return forgottenDrums()
 if(song===6)return drownDrums()
 if(song===5)return fallPercussion()
 if(song===4)return comePercussion()
 for(let i=0;i<60;i++){
 const u=i*8
 if(!lumi){
 if(i>=4&&(i<8||i>=10)){
 const pattern=i===10?'--HL-LH-':i===18?'L-H--LH-':'L-HL-LH-'
 ;[...pattern].forEach((v,j)=>{if(v!=='-')hit(1,v==='H'?1:0,u+j,0,.31,v==='H'?.89:j===0?.96:.72)})
 }
 continue
 }
 // Two rows of sixteenth notes, one for each hand. The verse leans
 // forward, the whistle rides four kicks, then the hum goes half-time.
 const verse=i%2?['K-----k---K-----','--t-S---t-t-S-t-']:['K------kK-----w-','--t-S-t---t-S--t']
 let rows=verse
 if(i<2)continue
 if(i===2)rows=['--------w-----w-','--t---t---t---t-']
 else if(i===3)rows=['K---------w---W-','--t-S-t---t-S-tt']
 else if(i===8||i===9)rows=['----w-------w---','--t-----t-------']
 else if(i>=18&&i<22)rows=['K-----W---k---w-','--t-S--t--t-S-t-']
 else if(i>=22&&i<27)rows=['K---k---K---k---','--T-S-T---T-S-Tt']
 else if(i>=35&&i<43)rows=['K-----w---k-----','--t-----S---t-t-']
 else if(i>=43)rows=['K-------k---W---','--t---t-S-----t-']
 if([7,17,26,34,42,50,57].includes(i))rows=['K-----k---W-W---','--t-S-t--t--S-ss']
 if(i===58)rows=['K---w---K-----W-','--t---t-S---s---']
 if(i===59)rows=['K---------------','T---------------']
 padBar(rows,u,i>=35&&i<58?.8:1)
 }
}
function padBar(rows,u,level){
 rows.forEach((row,hand)=>[...row].forEach((c,j)=>{
 if(c==='-')return
 const pad='KSTW'.indexOf(c.toUpperCase()),accent=c===c.toUpperCase()
 hit(1,hand,u+j/2,pad,[.36,.24,.13,.19][pad],(accent?1:.57)*level*1.32)
 const e=extra.at(-1)
 e.id='pad'+pad;e.digit=tracks[hand].length%2?1:2
 }))
}
function playGods(){
 total=when(62*8)
 const main=['C','Fmaj7','Gs','Fmaj7'],turn=['C','Am','Gs','Dm']
 for(let i=0;i<=59;i++){
 const ch=i<8?main[i%4]:i<10?'C':i<18?main[(i-10)%4]:i<27?turn[(i-18)%4]:i<35?main[(i-27)%4]:turn[(i-35)%4]
 const [,full,inner,top,high]=godsChords[ch],u=i*8
 changes.push({t:when(u),ch})
 const riff=i<18||i>=27&&i<35,thin=i>=43&&i<59,finish=i===59
 const pick=(j,strings,vol,len)=>pluck(ch,u+j,strings,Math.min(when(u+8)-.21,when(u+j)+len),vol)
 if(riff){
 pick(0,full,.89,.78);pick(2,inner,.72,.46);pick(3,top,.83,.44)
 pick(5,inner,.68,.35);pick(6,high,.86,.39);pick(7,'3',.51,.15)
 }else if(finish){
 pluck(ch,u,'5321',when(u+8),.94)
 pluck(ch,u+8,'5321',total,.7)
 }else{
 pick(0,full,thin?.55:.83,thin?.74:1.2)
 if(!thin){pick(3,top,.59,.62);pick(4,'3',.58,.38)}
 if(thin&&i%4===0)pick(4,inner,.47,.32)
 pick(6,high,thin?.86:.75,.23)
 }
 godsKeys(i,ch)
 }
}
function godsKeys(i,ch){
 const [bass,,,,,ring]=godsChords[ch],u=i*8
 const riff=i<18||i>=27&&i<35,thin=i>=43&&i<59,finish=i===59
 if(kit)return kitKeys(i,ch,u,bass,thin,finish)
 hit(2,0,u,bass,finish?2.6:thin?1.15:1.34,thin?.66:.89)
 if(riff||i>=18&&i<27)hit(2,0,u+6,bass+7,.34,.61)
 if(i<=9){
 const mid=ch==='C'?64:ch==='Gs'?67:65
 for(const [j,m] of [[0,ring],[2,mid],[3,mid===67?69:67],[5,mid],[6,ring]]){
 if(i===9&&j>=5)continue
 hit(2,1,u+j,m,.54,i<8?.84:.58)
 extra.at(-1).id+='-reed';extra.at(-1).reed=true
 }
 }
 let line=godsTune[i]
 if(thin){
 const round=Math.floor((i-43)/4)
 line=[['064 457 559 657 759','064 460 560 657 759','064 457 560 657 759','064 459 560 657 759'],
 ['057 259 360 460 560 657','057 259 360 460 560 657','057 260 360 460 562 659 757','057 457 560 659 757'],
 ['055 462 562 660 760','055 462 562 660 762','055 460 560 662 764','055 462 562 660 762'],
 ['062 462 560 662','062 462 560 662','062 462 560 659 760','062 364 462 560 659']][(i-43)%4][round]
 }
 if(finish)line='060'
 if(line)for(const token of line.split(' ')){
 const j=+token[0],m=+token.slice(1)-((i===22&&j>=4||i>22&&i<26||i===26&&j<6)?12:0)
 hit(2,1,u+j,m,finish?2.65:1.06,j%2?.93:1.07)
 extra.at(-1).double=true
 }
}
// Kit's tine piano. Leave the vocal room between short, syncopated answers.
function kitKeys(i,ch,u,bass,thin,finish){
 const low=(j,...args)=>tine(0,u+j,...args),high=(j,...args)=>tine(1,u+j,...args)
 const fifth=bass+7
 if(finish){
 low(0,36,2.6,1);high(0,64,.65,.92);high(3,67,.78,.76);high(7,60,2.4,.88)
 return
 }
 low(0,bass,thin?1.38:.59,thin?.74:1)
 if(!thin){
 if(i!==8&&i!==9)low(3,fifth,.32,.68)
 low(5,bass,.42,.83)
 if(i%4===3)low(7,fifth,.19,.62)
 }else if(i%4===2)low(6,fifth,.34,.57)
 const figures={
 C:[60,64,67,71,69,67],Fmaj7:[60,65,69,67,64,60],
 Gs:[59,62,67,69,71,67],Am:[60,64,69,72,71,67],Dm:[62,65,69,72,69,65]}
 const notes=figures[ch]
 if(i<9){
 const steps=i===8?[0,3,6]:i%2?[0,2,3,5,7]:[0,1,3,4,6,7]
 steps.forEach((j,n)=>high(j,notes[i>=4&&i<8?[2,1,0,2,4,5][n]:n],.57,j%3?.76:1))
 return
 }
 if(i===9)high(1,67,.74,.73)
 if(thin){
 high(0,notes[1],.95,.68)
 if(i%2)high(3,notes[2],.56,.58)
 high(6,notes[i%2?0:3],.43,.67)
 }else{
 const line=godsTune[i].split(' ')
 for(const [n,token] of line.entries()){
 const j=+token[0],m=+token.slice(1)-((i===22&&j>=4||i>22&&i<26||i===26&&j<6)?12:0)
 if(n&&line[n-1].slice(1)===token.slice(1)&&j%4)continue
 high(j,m,.66,j%2?.91:1.05,true)
 }
 if(+line.at(-1)[0]<=5)high(7,notes[1],.31,.67)
 }
}
// When They Come for You • 120 BPM. Capo III turns Am, G, F and C
// into Cm, Bb, Ab and Eb. Mira plays the pickup with Pip at 1.25.
Object.assign(shapes,{openG:[52,63,23,13],addF:[21,32,43,13]})
const comeVoice=[[5,55],[6,60],[7,63],[8,55],[9,60],[10,60],[12,60],[13,60],[14,63],[15,62],[16,62],[18,62],[21,55],[22,60],[23,63],[24,55],[25,60],[26,60],[28,60],[29,60],[30,63],[31,63],[32,63],[33,62],[34,62],[37,55],[38,60],[39,63],[40,55],[41,60],[42,60],[44,60],[45,60],[46,63],[47,62],[48,62],[50,62],[52,65],[53,63],[54,63],[55,65],[56,63],[57,63],[59,68],[60,68],[61,65],[62,65],[63,65],[64,63],[65,63],[66,63],[69,55],[70,60],[71,63],[72,55],[73,60],[74,60],[76,60],[77,60],[78,55],[79,55],[80,58],[81,58],[85,55],[86,60],[87,63],[88,55],[89,60],[90,60],[92,60],[93,55],[94,55],[97,58],[98,58],[101,55],[102,60],[103,63],[104,55],[105,60],[106,60],[108,60],[109,60],[110,63],[111,62],[112,62],[114,62],[116,65],[117,63],[118,63],[119,65],[120,63],[121,63],[123,68],[124,68],[125,65],[126,65],[127,65],[128,63],[129,63],[130,63],[133,65],[134,67],[135,70],[136,67],[137,67],[138,72],[140,72],[141,72],[143,72],[144,70],[145,70],[146,65],[147,65],[149,65],[150,67],[151,70],[152,67],[153,67],[154,72],[156,72],[157,72],[158,74],[159,70],[160,70],[161,70],[162,70],[165,65],[166,67],[167,70],[168,67],[169,67],[170,72],[172,72],[173,72],[174,74],[175,72],[177,62],[178,65],[179,62],[180,65],[187,68],[188,68],[189,68],[190,68],[191,68],[192,63],[193,63],[201,53],[202,55],[203,58],[204,58],[205,58],[206,58],[207,58],[208,58],[209,60],[210,60],[217,53],[218,55],[219,58],[220,58],[221,58],[222,58],[223,58],[224,62],[225,63],[226,62],[227,63],[228,62],[229,63],[230,62],[231,63],[232,55],[233,58],[234,58],[235,58],[236,58],[237,58],[238,58],[239,55],[240,56],[241,58],[242,55],[247,58],[248,58],[249,55],[250,55],[254,62],[255,55],[256,60],[257,62],[258,62],[259,55],[260,62],[261,62],[262,62],[263,62],[264,55],[265,58],[266,58],[267,58],[268,58],[269,58],[270,58],[271,55],[272,58],[273,60],[274,60],[281,63],[282,63],[283,62],[284,63],[285,63],[286,62],[287,63],[288,67],[289,67],[290,67],[291,65],[292,67],[293,65],[294,68],[295,68],[296,67],[297,63],[298,63],[299,58],[300,58],[301,58],[302,58],[303,55],[304,56],[305,58],[306,55],[311,58],[312,58],[313,55],[314,55],[318,62],[319,55],[320,60],[321,62],[322,62],[323,55],[324,62],[325,62],[326,62],[327,62],[328,55],[329,58],[330,58],[331,58],[332,58],[333,58],[334,58],[335,55],[336,58],[337,60],[338,60],[345,63],[346,63],[347,62],[348,63],[349,63],[350,62],[351,63],[352,63],[353,60],[354,60],[357,63],[358,63],[359,62],[360,62],[361,58],[362,58],[365,60],[366,63],[367,62],[368,62],[369,60],[373,58],[374,58],[375,55],[376,55],[378,58],[379,60],[380,60],[489,55],[490,55],[491,58],[492,58],[493,58],[494,58],[495,58],[496,58],[497,60],[498,60],[505,68],[506,67],[507,65],[508,65],[509,65],[510,67],[511,63],[512,67],[513,67],[514,63],[515,65],[516,68],[517,63],[518,63],[519,63],[520,62],[521,63],[522,63],[523,63],[524,63],[525,63],[526,63],[527,62],[528,62],[529,60],[530,60],[535,55],[536,58],[537,55],[542,68],[543,65],[544,67],[545,65],[546,63],[547,55],[548,67],[549,67],[550,67],[551,67],[552,63],[553,63],[555,58],[556,67],[557,65],[558,67],[559,67],[560,67],[561,63],[563,58],[564,67],[565,65],[566,65],[567,65],[568,63],[569,63],[570,63],[571,58],[572,67],[573,65],[574,65],[575,67],[576,67],[577,63],[578,63],[580,65],[581,65],[582,67],[583,67],[584,65],[585,63],[586,67],[587,65],[588,67],[589,67],[590,68],[591,65],[592,63],[593,63],[596,63],[597,63],[598,63],[599,62],[600,62],[601,60],[602,60],[603,60],[605,60],[606,60],[607,55],[608,58],[609,58],[610,58],[617,65],[618,67],[619,67],[620,67],[621,67],[622,67],[623,67],[624,67],[625,63],[626,63],[627,63],[633,68],[634,70],[635,70],[636,70],[637,70],[638,67],[639,67],[640,65],[642,62],[643,63],[644,63],[649,62],[650,63],[651,62],[652,63],[653,63],[654,63],[655,63],[656,63],[657,60],[658,60],[659,60],[663,55],[664,56],[665,60]]
function playCome(){
 total=224
 // Pip carries the tune when Mira sits out.
 const melody=comeVoice.filter(([u,m],j,a)=>!j||m!==a[j-1][1]||u-a[j-1][0]>1||u%4===0)
 const cycle=['C','addF','C','addF','C','addF','addF','openG']
 const opening=['Am','Am','openG','Am','openG','Am','openG','addF','C']
 const solo=['Am','C','Am','C','Am','Am','openG','addF','addF','addF','openG']
 const soloLines=[
 '0C 1E 3E 5E 6C 7E','0F 1E 3E 5E 6C 7E','0F 1E 3E 4F 5G 6F',
 '0E 1G 2E 3G 4B 6E 7G','0F 1E 3E 5E 6C 7E','0F 1E 2C 3E 5E 6C 7E',
 '0F 1E 2D 3E 4G 6F','0C 1E 2C 3E 4C 5E 6C 7F',
 '0C 1E 2C 3E 4C 5E 6C 7G','0C 1E 2C 3E 4C 5E 6C 7E','0F 1E 2D 3E 4G 6F']
 const finale=[
 '0E 1G 2B 4B 5G 6E','0C 1E 2A 4E 6A 7B','0B 1G 3E 4B 6G',
 '0E 1D 2F 3E 5D 7E','0B 1G 2E 4G 5B 6G','0C 1E 2A 4E 5F 7E',
 '0G 2E 3C 4G 6E','0D 1F 3D 4E 5F 6D 7E']
 const tune={b:58,C:60,D:62,E:63,F:65,G:67,A:68,B:70}
 for(let i=0;i<=109;i++){
 const u=i*8,breakdown=i>=50&&i<=60,outro=i>=83
 const ch=i===109?'openG':i<25?opening[i===0?0:1+(i-1)%8]:breakdown?solo[i-50]:cycle[(i-25)%8]
 const [root,bass,low]=({Am:[5,48,'42'],openG:[6,46,'43'],addF:[4,44,'32'],C:[5,39,'42']})[ch]
 changes.push({t:when(u),ch})
 const chord=root+'32'
 const pick=(j,s,v,d)=>pluck(ch,u+j,s,Math.min(when(u+8)-.21,when(u+j)+d),v)
 if(i===109){
 pluck(ch,u,'6321',when(u+8),.9)
 pluck(ch,u+8,'6321',total,.51)
 }else if(i===0){
 pick(5,'3',.49,.42);pick(6,'2',.52,.26)
 }else if(i===49){
 pick(0,chord,.8,.68)
 }else if(breakdown){
 if(i>=53)pick(0,chord,.63,1.37)
 if(i>=57)pick(4,low,.5,.61)
 }else if(outro){
 pick(0,chord,.78,1.1);pick(3,'21',.62,.43);pick(5,low,.61,.4);pick(6,'321',.68,.23)
 }else if(i<25){
 pick(0,chord,.79,.95);pick(2,low,.46,.38);pick(4,'321',.74,.44)
 if(i%2===0)pick(6,'32',.52,.29)
 else pick(6,'1',.48,.25)
 }else{
 pick(0,chord,.78,.89);pick(2,'3',.52,.25);pick(3,'21',.68,.4)
 pick(5,low,.54,.29);pick(6,i%2?'32':'321',.62,.29)
 }
 if(i){
 hit(2,0,u,bass,i===109?2.5:i===49?.68:1.55,breakdown?.69:.84)
 if(i<49||i>=61&&i<109)hit(2,0,u+6,bass===48?43:bass+7,.38,.56)
 }
 for(const [tick,m] of melody)if(tick>=u&&tick<u+8&&tick<664){
 hit(2,1,tick,m>72?m-12:m,.77,tick%2?.84:1)
 extra.at(-1).double=true
 }
 let line=breakdown?soloLines[i-50]:outro?finale[(i-25)%8]:''
 if(i===49)line='0E 2b'
 if(i===83)line='0C 1G 3B 5G 6B'
 if(i===84)line='0D 2F 4E 6D 7E'
 if(i===109)line='0b'
 if(outro&&i>=93&&i<108){
 if(i%8===5)line='0E 1B 2F 4F 6D 7B'
 if(i%8===1)line='0B 1F 2G 3B 4F 6E 7F'
 if(i%8===7)line='0C 1E 2C 4E 6G 7E'
 }
 if(line)for(const token of line.split(' ')){
 const j=+token[0]
 hit(2,1,u+j,tune[token[1]],i===109?2.6:outro?1.5:.78,j%2?.84:1)
 const e=extra.at(-1);e.patch=outro?'strings':'solo';e.id+=e.patch
 }
 }
}
function comePercussion(){
 for(let i=1;i<=108;i++){
 const u=i*8
 if(i===50||i===51||i===52)continue
 if(!lumi){
 let pattern=i%2?'L-h-H-lh':'L--H-lH-'
 if(i>=25&&i<49||i>=61&&i<83)pattern=i%2?'L-l-Hh-l':'L-hH-lHh'
 if(i===49)pattern='---l-h-l'
 if(i>=53&&i<=60)pattern=i<57?'H-------':i===60?'L--HLhLH':i===59?'L-H-L-H-':'L---H---'
 ;[...pattern].forEach((v,j)=>{if(v!=='-')hit(1,v.toUpperCase()==='H'?1:0,u+j,0,.31,v===v.toLowerCase()?.41:.88)})
 continue
 }
 let rows=i%2?['K-----------k---','t-t-t-t-S---t-t-']:['K---------k-----','t-t-t-S---t-S-t-']
 if(i>=25&&i<49||i>=61&&i<83)rows=i%2?['K-----w---K---w-','--t-t---S---t-tt']:['K---w-----k-----','t-t---S---t-S-t-']
 if(i===49)rows=['------w---w---w-','----------------']
 if(i>=53&&i<=60)rows=i<57?['K---------------','T---------------']:i===60?['K-------K---W---','------S---t---ss']:i===59?['K---K---K---K---','--t---t---t---t-']:['K-------w-------','----------------']
 if(i>=83)rows=i%2?['K---------------','------t-S-------']:['K---------k-----','------S-----S---']
 if([16,24,40,76,96,108].includes(i))rows=['K-------w---W---','--t---S---t---ss']
 padBar(rows,u,i<25?.83:1)
 }
}
// Fall Down · 82 bpm. Three 24-bar verses and a piano coda.
const fallVoice=[[2, 71], [3, 71], [4, 62], [5, 67], [6, 67], [7, 67], [8, 67], [10, 65], [11, 67], [12, 67], [13, 62], [14, 64], [15, 64], [17, 59], [18, 60], [19, 59], [20, 59], [24, 55], [25, 59], [26, 65], [27, 62], [28, 64], [29, 64], [30, 62], [35, 57], [36, 57], [37, 55], [38, 55], [39, 57], [41, 55], [44, 64], [45, 55], [46, 55], [47, 55], [49, 67], [50, 55], [51, 55], [52, 60], [53, 60], [54, 60], [55, 60], [56, 60], [57, 62], [58, 64], [59, 65], [60, 65], [61, 65], [62, 65], [63, 65], [65, 62], [66, 59], [67, 65], [68, 55], [69, 59], [71, 60], [72, 55], [73, 55], [74, 55], [77, 60], [78, 65], [79, 65], [80, 64], [81, 67], [82, 64], [83, 59], [87, 67], [88, 67], [89, 64], [90, 59], [91, 64], [92, 62], [93, 60], [97, 59], [98, 57], [99, 57], [100, 55], [101, 55], [103, 59], [104, 64], [105, 55], [106, 55], [108, 55], [109, 55], [110, 57], [111, 60], [112, 60], [113, 60], [115, 62], [116, 65], [117, 67], [118, 69], [119, 69], [120, 67], [121, 67], [122, 67], [125, 65], [126, 69], [127, 65], [128, 67], [129, 65], [131, 64], [132, 64], [138, 60], [139, 57], [140, 55], [153, 64], [154, 59], [155, 62], [156, 62], [157, 60], [160, 71], [161, 71], [162, 71], [163, 71], [164, 67], [165, 67], [166, 67], [168, 67], [169, 69], [170, 71], [171, 65], [172, 67], [175, 62], [176, 64], [177, 64], [179, 67], [185, 62], [186, 65], [187, 67], [188, 67], [189, 64], [190, 59], [191, 60], [201, 62], [202, 67], [203, 67], [204, 67], [205, 67], [206, 67], [207, 67], [208, 67], [209, 65], [210, 67], [211, 67], [212, 67], [213, 67], [217, 62], [218, 64], [219, 64], [220, 64], [221, 64], [222, 64], [223, 64], [225, 64], [226, 57], [227, 65], [228, 55], [232, 65], [233, 55], [234, 55], [235, 55], [236, 57], [237, 55], [238, 55], [239, 60], [240, 59], [241, 60], [242, 60], [243, 60], [251, 65], [253, 67], [254, 64], [255, 62], [256, 59], [257, 62], [258, 64], [259, 67], [260, 67], [262, 60], [263, 65], [264, 55], [265, 55], [267, 64], [268, 65], [269, 64], [270, 59], [271, 60], [272, 60], [273, 62], [274, 64], [277, 67], [278, 71], [279, 69], [280, 67], [281, 65], [283, 64], [284, 65], [285, 62], [286, 60], [288, 57], [289, 60], [291, 59], [292, 59], [293, 59], [294, 62], [295, 62], [296, 60], [297, 59], [301, 62], [302, 59], [303, 60], [304, 60], [311, 62], [312, 60], [313, 60], [314, 60], [315, 60], [316, 57], [317, 57], [325, 57], [326, 55], [327, 55], [328, 55], [329, 55], [330, 55], [332, 65], [337, 60], [338, 64], [339, 62], [340, 64], [341, 62], [342, 59], [343, 60], [345, 64], [346, 67], [347, 67], [348, 71], [349, 71], [350, 67], [351, 67], [352, 65], [353, 67], [354, 67], [355, 64], [356, 64], [360, 65], [361, 64], [362, 59], [363, 62], [364, 62], [366, 64], [367, 62], [368, 65], [369, 65], [370, 65], [371, 55], [377, 64], [378, 65], [379, 65], [380, 65], [381, 64], [382, 60], [383, 60], [393, 62], [394, 67], [395, 67], [396, 67], [397, 65], [398, 67], [399, 67], [400, 67], [401, 65], [402, 67], [403, 67], [404, 67], [405, 67], [407, 65], [408, 60], [409, 62], [410, 59], [411, 65], [412, 62], [413, 62], [414, 60], [415, 60], [417, 62], [418, 64], [419, 64], [420, 62], [421, 60], [422, 64], [423, 59], [424, 62], [432, 59], [433, 60], [434, 64], [435, 62], [436, 62], [437, 60], [438, 60], [439, 64], [440, 62], [441, 57], [442, 60], [443, 60], [444, 62], [445, 59], [446, 59], [447, 64], [448, 59], [449, 60], [450, 65], [451, 67], [452, 71], [453, 62], [454, 60], [456, 62], [457, 62], [458, 62], [459, 59], [460, 62], [461, 60], [462, 62], [463, 59], [465, 55], [466, 59], [468, 59], [470, 59], [471, 65], [472, 55], [477, 60], [478, 64], [479, 64], [480, 65], [481, 67], [482, 67], [483, 67], [484, 67], [485, 57], [486, 62], [487, 60], [493, 60], [494, 60], [495, 60], [497, 62], [498, 59], [499, 60], [500, 60], [504, 60], [505, 60], [507, 60], [511, 59], [512, 59], [513, 60], [520, 55], [521, 60], [522, 62], [523, 59], [524, 59], [525, 59], [528, 60], [529, 64], [530, 64], [531, 64], [532, 64], [533, 64], [536, 59], [537, 67], [538, 71], [539, 71], [540, 67], [541, 67], [542, 67], [544, 71], [545, 71], [546, 71], [547, 71], [548, 67], [549, 67], [552, 67], [553, 69], [554, 71], [555, 65], [556, 67], [558, 71], [559, 72], [562, 64], [563, 65], [564, 67], [569, 64], [570, 65], [571, 67], [572, 67], [573, 67], [574, 67], [575, 65], [576, 64], [577, 64], [587, 62], [588, 65], [589, 65], [590, 65], [591, 65], [592, 59]]
function playFall(){
 total=240.74
 const melody=fallVoice.filter(([u,m],i,a)=>!i||m!==a[i-1][1]||u-a[i-1][0]>1||u%4===0)
 for(const [u,m] of melody){
 hit(2,1,u,m,1.03,u%4?.84:1)
 extra.at(-1).double=true
 }
 const echoes=[
 [0,64,67,62,0,64,0,69],[62,67,59,67,0,64,67,59],
 [60,64,67,71,0,72,69,64],[67,62,59,65,0,64,0,62],
 [60,0,67,62,0,64,0,69],[67,0,62,65,0,64,0,59]]
 for(let i=0;i<80;i++){
 const u=i*8,j=i%24,odd=i%2,quiet=j>=20
 const level=quiet?.76:i>=78?.78:i<24?.89:1
 const bass=(...pairs)=>{for(const [k,m] of pairs)hit(2,0,u+k,m,1.85,(k===2?.72:1)*level)}
 // Each change releases the old fretting hand before the next attack.
 const grip=(k,ch,...notes)=>{
 const t=when(u+k)
 for(let n=events.length-1;n>=0&&events[n].t>t-3;n--)events[n].end=Math.min(events[n].end,t-.21)
 changes.push({t,ch})
 for(const [x,str,v] of notes)pluck(ch,u+x,str,when(u+x)+1.86,v*level)
 }
 if(j<16){
 if(!odd){
 bass([0,36],[2,40],[3,45])
 grip(0,'C',[0,532,.9],[1,4,.64],[2,3,.76])
 grip(3,'G6',[3,42,.9])
 grip(5,'Am',[5,421,.8],[7,3,.68])
 }else{
 bass([0,43],[2,48],[3,41])
 grip(0,'G6',[0,632,.87],[1,3,.58],[2,2,.74])
 grip(3,'addF',[3,4321,.83],[5,j%4===3?32:21,.7])
 grip(7,'Cmaj7',[7,2,.66])
 }
 }else if(j<20){
 if(!odd){
 bass([0,40])
 grip(0,'C',[0,5321,.94],[3,321,.77],[6,4,.73],[7,3,.65])
 }else{
 bass([0,43],[3,41],[6,j===19?47:43])
 grip(0,'G6',[0,632,.91])
 grip(3,'addF',[3,4321,.85])
 grip(6,'openG',[6,621,.77])
 }
 }else if(j===20){
 bass([0,36])
 grip(0,'C',[0,5321,1],[3,32,.7],[6,4,.67])
 }else if(j===21){
 bass([0,45],[3,43])
 grip(0,'Am',[0,532,.95],[2,1,.68])
 grip(3,'G6',[3,632,1],[5,3,.68],[7,2,.72])
 }else{
 bass([0,41],[3,43])
 grip(0,'addF',[0,4321,.96])
 if(j===22)grip(3,'openG',[3,6321,.9],[7,2,.58])
 else{
 grip(3,'G6',[3,632,.94])
 grip(6,'C',[6,21,.73])
 }
 }
 if(i>=74)echoes[i-74].forEach((m,k)=>{
 if(m)hit(2,1,u+k,m,1.1,(k%2?.82:1)*level)
 })
 }
 changes.push({t:when(640),ch:'C'})
 pluck('C',640,5321,when(651),.76)
 pluck('C',643,32,when(652),.48)
 hit(2,0,640,36,3.7,.83)
 hit(2,1,640,60,3.9,.81)
}
// Drown Me, 130 BPM. G and D shapes over capo III sound Bb and F.
Object.assign(shapes,{D:[32,12,23],Dsus:[32,0,23,13]})
const drownTune=[
 '055 158 362 558 757','057 360 462','262 465 560','162 462',
 '062 367 465 563 662','162 263 465','065 563 665','162',
 '', '055 158 362 558 757','057 360 462','262 465 560',
 '263 362 565','065 462 560','062 263 362','563 665','060 162','',
 '060 162','062 170 567','065','167 270 567 765','065 369',
 '157 260 560','053 165','169 472 670','067 170 360 565',
 '169 270 567','065','169 270 567','065 369','260 660',
 '053 165','169 472 670','070 570','065 567','065 360'
]
function drownF(i){return i>=24&&i%8<4}
// Forgotten Me · 96 BPM. Two cells per bar, with a five-bar refrain.
const forgottenHarmony={
 C:['C',5,36,43],E:['C',4,40,48],D:['Dm',4,38,45],
 G:['openG',6,43,38],A:['Am',5,45,40],F:['Fmaj7',4,41,48]
}
function forgottenBar(i){
 if(i<28||i>=68&&i<92){
 const j=i%64
 return j%2===0?'CD':j===17||j===23?'ED':j===27||j===3||j===1?'CC':j%4===1||j===15?'EG':'CG'
 }
 if(i<43||i>=92&&i<122)return ['AA','GG','GA','AC','CC'][(i-28)%64%5]
 if(i<51)return ['AA','GG','AA','CC'][(i-43)%4]
 if(i<59)return i%2?'FF':'FG'
 if(i<68)return i%2?'CC':'FG'
 return ['AA','GG','GA','AC','CC','CC','CC'][i-122]
}
// Side with the Band, 120 BPM. The refrain resolves across five bars.
// A three-bar bass walk and an eight-bar interlude separate the returns.
function sideBar(i){
 if(i>=146)return {ch:'C',ending:true}
 if(i>=78&&i<86)return {ch:['C','Am','openG','addF'][(i-78)%4],bridge:true,j:(i-78)%4}
 if(i>=40&&i<43)return {ch:['C','addF','Dm'][i-40],walk:true,j:i-40}
 const start=i<40?0:i<78?43:86,j=(i-start)%5
 const verse=i<25||start===43&&i<63
 return {ch:['C','addF','Dm',verse?'addF':'Dm','C'][j],verse,j}
}
const sideBass={C:5,addF:4,Dm:4,Am:5,openG:6}
function playSide(){
 total=297.08
 for(let i=0;i<=146;i++){
 const u=i*8,{ch,verse,bridge,walk,j,ending}=sideBar(i),b=sideBass[ch]
 changes.push({t:when(u),ch})
 const pick=(k,str,v,d)=>pluck(ch,u+k,str,Math.min(ending?total:when(u+8)-.215,when(u+k)+d),v)
 if(ending){pick(0,5321,.79,4.7);break}
 if(walk||bridge){
 pick(0,b+'2',.75,1.56);pick(3,3,.57,.83);pick(5,1,.62,.49)
 }else if(verse||i>=131){
 // The two clipped responses land on the same eighths as the piano.
 pick(0,b+'2',.77,1.03);pick(2,3,.58,.53);pick(3,1,.65,.86)
 pick(5,32,.64,.43);pick(6,j===4?2:1,.55,.27)
 }else{
 pick(0,b+'321',.88,1.1);pick(3,3,.56,.64)
 pick(4,b,.75,.65);pick(5,21,.74,.52)
 if(j!==4)pick(6,3,.48,.26)
 }
 }
 sideKeys(false)
}
function sideElectric(i,play){
 const {ch,verse,bridge,walk,j}=sideBar(i),b=sideBass[ch]
 if(bridge){
 play(0,b+'31',.9,.61);play(2,2,.68,.48);play(4,31,.72,.31);play(6,2,.6,.28)
 }else if(walk||i<5||i>=141){
 play(0,b+'2',.81,1.47);play(3,3,.63,.75);play(5,1,.65,.51)
 }else if(verse){
 play(0,b,.9,.97);play(1,3,.62,.61);play(3,21,.81,.27)
 play(5,b+'3',.78,.48);play(6,2,.65,.23)
 }else{
 play(0,b+'31',.88,.72);play(2,2,.63,.32)
 play(3,32,.74,.24);play(4,b,.84,.62);play(5,1,.71,.54)
 if(j===4)play(6,3,.58,.28)
 }
}
const sideIntro=['30210330','55340003','45240403','34404040','30103010']
const sideMelody=['22723305','55044405','54066002','54304404','50330012',
 '22723305','54064405','54066005','54405404','53110000']
const sideRefrain=['00080708','85560440','40000066','00304404','50333000',
 '00405506','55440606','62000003','00564004','50300000',
 '00405665','44056008','12820000','00504404','31800000']
function sideKeys(electric){
 for(let i=0;i<=146;i++){
 const {ch,bridge,walk,verse,ending,j}=sideBar(i),u=8*i
 const [root,third,fifth]=({C:[36,40,43],addF:[41,45,48],Dm:[38,41,45],Am:[45,48,40],openG:[43,47,38]})[ch]
 function key(hand,k,m,d,v,double=false){
 if(electric)return tine(hand,u+k,m,d,v,double)
 hit(2,hand,u+k,m,d,v);extra.at(-1).double=double
 }
 if(ending){key(0,0,36,2.48,.82);key(1,0,67,1.13,.76);key(1,5,60,2.54,.67);break}
 const low=walk?[36,37,38][j]:root
 key(0,0,low,walk?1.83:1.08,bridge?1:.88)
 if(!walk){
 if(electric&&i>=5)key(0,3,fifth,.29,.62)
 key(0,electric?5:4,electric?third:fifth,.66,.72)
 if(j===4&&i>=5)key(0,6,40,.37,.58)
 }
 const riff=i<5||walk||bridge||i>=131
 let line
 if(bridge)line=['33588351','66383613','52257525','44681641'][j]
 else if(walk||i<5||i>=131)line=sideIntro[j]
 else if(verse)line=sideMelody[(i-(i<40?5:43))%10]
 else line=sideRefrain[(i-(i<40?25:i<78?63:86))%15]
 if(electric&&riff&&!bridge)line=['30503051','40564003','20406042','40604031','30508103'][j]
 if(i===85)line='46081000'
 if(i===145)line='50301000'
 for(let k=0;k<8;k++){
 const m=[0,60,62,64,65,67,69,71,72][+line[k]]
 if(!m||electric&&k>0&&line[k]===line[k-1])continue
 key(1,k,m,electric?.71:.86,(riff?.78:.92)*(k%2?.84:1),!riff)
 }
 }
}
function sideDrums(){
 for(let i=5;i<=146;i++){
 if(i>=78&&i<82||i===40||i===41)continue
 const {verse,j}=sideBar(i),fill=[24,39,42,62,77,85,100,115,130,140].includes(i)
 const soft=verse||i>=141,level=soft?.71:i>=86&&i<116?.95:.84
 if(lumi){
 const row=i===146?['K---------------','T---------------']:fill?
 ['K---------w-W---','----t---s-----ss']:soft?
 ['K-----------k---','------t---t-----']:i%2?
 ['K---------k-----','----t---S---t---']:['K-----w-----k---','--t-----S-----t-']
 padBar(row,i*8,level)
 }else{
 const row=i===146?'L-------':fill?'L--hL-lH':soft?j===4?'L----h--':'L--h--l-':i%2?'L--lH--h':'L-h-H-l-'
 ;[...row].forEach((c,k)=>{if(c!=='-')hit(1,+(c.toUpperCase()==='H'),i*8+k,0,.31,level*(c===c.toUpperCase()?1:.56))})
 }
 }
}
// Wave Pass. Capo IV turns G, C, D and Em into B, E, F# and G#m.
// The first four eighths are a vocal pickup. Preserve the empty downbeat.
Object.assign(shapes,{Em:[52,42]})
function waveChord(i){
 if(i===0||i>=116)return 'openG'
 if(i<=16||i>=33&&i<=48)return i%8===4?'C':'openG'
 if(i>=65&&i<=84)return i>=81?(i<83?'C':'D2'):(i-65)%4<2?'Em':'D2'
 if(i>=101)return ['openG','C','D','Em'][(i-101)%4]
 return ['openG','C','D','C','openG','C','D','D'][(i-(i>=85?85:17))%8]
}
const waveRoot={openG:6,C:5,D:4,D2:4,Em:6}
function playWave(){
 total=207.04
 for(let i=0;i<=119;i++){
 const ch=waveChord(i),u=8*i,b=waveRoot[ch]
 changes.push({t:when(u),ch})
 const pick=(k,str,v,d)=>pluck(ch,u+k,str,Math.min(i===119?total:when(u+8)-.215,when(u+k)+d),v)
 if(i<4||i===32||i===64)continue
 if(i===119){pick(0,6321,.73,2.82);continue}
 if(i>=65&&i<81){
 pick(0,b+'2',.71,1.35);pick(3,3,.56,.66)
 pick(4,1,.61,.59);pick(6,2,.49,.2)
 }else if(i<17||i>=33&&i<=48||i>=101){
 pick(0,b+'3',.8,1.26);pick(1,2,.51,.61);pick(2,1,.57,.74)
 pick(4,b+'2',.68,.58);pick(5,3,.54,.39)
 if(i%4!==0)pick(6,1,.63,.2)
 }else{
 pick(0,b+'321',.88,.76);pick(2,3,.56,.41)
 pick(3,21,.72,.58);pick(4,b,.81,.58);pick(6,32,.63,.2)
 }
 }
 waveKeys(false)
}
function waveElectric(i,play){
 const b=waveRoot[waveChord(i)]
 if(!i||i===32||i===64)return
 if(i<=4||i>=65&&i<81){
 play(0,b+'2',.75,1.28)
 if(i>=3)play(4,31,.62,.61)
 }else if(i>=101){
 play(0,b+'31',.78,1.35);play(2,2,.58,.79)
 play(4,3,.64,.58);play(6,21,.58,.2)
 }else{
 play(0,b,.88,.76);play(1,32,.71,.24)
 play(3,21,.8,.21);play(4,b+'3',.79,.54)
 play(5,2,.62,.36);play(6,1,.68,.2)
 }
}
// One digit per eighth note, zero sustains the preceding pitch.
const waveVerse=['20603043','30110003','30210005','50443000','20100000','35003503','13503503','50350210']
const waveHook=['10505055','80340015','58504102','40403201','30505008','40808080','85500543','20000021']
const waveClose=['23505005','80503211','20000241','01000101']
function waveKeys(electric){
 const tones=[0,59,61,63,64,66,58,56,68,71]
 for(let i=1;i<=119;i++){
 const u=i*8,ch=waveChord(i),j=(i-1)%8
 const [root,fifth,third]=({openG:[47,42,39],C:[40,47,44],D:[42,37,46],D2:[42,37,44],Em:[44,39,47]})[ch]
 const verse=i<17||i>=33&&i<=48,bridge=i>=65&&i<85
 function key(hand,k,m,d,v,double=false){
 if(electric)return tine(hand,u+k,m,d,v,double)
 hit(2,hand,u+k,m,d,v);extra.at(-1).double=double
 }
 if(i===119){key(0,0,47,2.5,.82);key(1,0,59,2.5,.66);break}
 if(i!==32&&i!==64){
 key(0,0,root,verse?1.18:.84,.91)
 if(electric&&i>4&&i%2)key(0,3,fifth,.23,.57)
 if(i>4&&i<116)key(0,4,electric?third:root,.49,.72)
 if(verse&&j>=4||i>=17&&!verse&&!bridge&&i%2===0)
 key(0,6,verse?(j===7?49:46):third,.36,.6)
 }
 let line=verse?waveVerse[j]:waveHook[(i-(i>=85?85:17))%8]
 if(i>=101)line=waveClose[(i-101)%4]
 if(i>=116)line=['61010000','13503503','50301000'][i-116]
 if(bridge)line=i<81?['70100031','35700021','50500750','70005504'][(i-65)%4]:['41410405','41410485','25252525','57000026'][i-81]
 // Kit answers the vocal with a descending bell figure on the offbeat.
 if(electric&&verse&&j>=5)line=['90530805','50310203','10530210'][j-5]
 if(electric&&i>=81&&i<=84)line=['40810504','10850804','20580205','57000026'][i-81]
 const fill=verse&&j>=5||i>=81&&i<=84||i>=117
 for(let k=0;k<8;k++){
 const m=tones[+line[k]]
 if(!m)continue
 if(electric&&k&&line[k]===line[k-1])continue
 const at=electric&&fill&&k===3&&line[4]==='0'?3.5:k
 key(1,at,m,electric?.56:.77,k%2?.72:.9,!fill)
 }
 }
}
function waveDrums(){
 for(let i=1;i<=119;i++){
 if(i===65||i===66)continue
 const light=i<17||i>=33&&i<49||i>=101
 const fill=[4,12,16,24,32,48,56,64,76,84,92,100,115].includes(i)
 const level=i>=116?.63:light?.76:.92
 if(lumi){
 const pattern=i===119?['K---------------','----------------']:i===83?['K---K---K---K---','--t---t---t---t-']:
 fill?['K-------K---w---','----t-----s---ss']:light?
 ['K---------w-----',i<5?'----------------':'--t-----S-----t-']:
 i%2?['K-----k-----w---','--t-----S---s-t-']:['K-------k---W---','--t---t-S-----t-']
 padBar(pattern,i*8,level)
 }else{
 const row=i<5||i===119?'L-------':i===83?'LHLHLHLH':fill?'L--lH-lH':light?'L--hH---':i%2?'L-l-H--h':'L-hlH-L-'
 ;[...row].forEach((c,k)=>{if(c!=='-')hit(1,+(c.toUpperCase()==='H'),8*i+k,0,.31,level*(c===c.toUpperCase()?1:.54))})
 }
 }
}
function playForgotten(){
 total=322.58
 for(let i=0;i<=128;i++){
 const row=forgottenBar(i)
 for(let h=0;h<2;h++){
 const u=8*i+h*4,[ch,root]=forgottenHarmony[row[h]]
 changes.push({t:when(u),ch})
 const pick=(k,ss,v,d)=>pluck(ch,u+k,ss,Math.min(when(u+4)-.215,when(u+k)+d),v)
 if(i<2||i===67&&h)continue
 if(i===128){if(!h)pluck('C',u,5321,total,.78);break}
 if(i>=43&&i<59){
 pick(0,root+'2',.68,1.05);pick(1,3,.49,.72);pick(2,1,.55,.42)
 }else if(i>=28&&i<43||i>=92&&i<122){
 pick(0,root+'31',.87,.88);pick(1,2,.63,.63)
 pick(2,h?32:21,.72,.41)
 }else{
 pick(0,root+(h?'2':'3'),.76,.98);pick(1,h?3:2,.52,.67)
 pick(2,h?1:31,.66,.42)
 if(i>=12&&i<28||i>=76&&i<92)pick(3,2,.48,.1)
 }
 }
 }
 forgottenKeys(false)
}
function forgottenKeys(electric){
 // Scale degrees C4 through C5. Zero leaves the previous key ringing.
 const scale=[0,60,62,64,65,67,69,71,72]
 const opening=['83352444','35353555','83352644','13353553']
 const bridge=['36633817','65257258','66366383','36535353',
 '44441414','44116625','27411416','41663625',
 '24411414','41636627','24411414','41663627',
 '21185331','41822577','57318313','48122527']
 for(let i=0;i<=128;i++){
 const u=i*8,row=forgottenBar(i),j=i%64
 const soft=i<4||i>=43&&i<68||i>=122
 function note(hand,k,m,d,v,dbl=false){
 if(electric)return tine(hand,u+k,m,d,v,dbl)
 hit(2,hand,u+k,m,d,v);extra.at(-1).double=dbl
 }
 if(i===128){note(0,0,36,2.4,.78);note(1,0,60,2.38,.71);break}
 if(i>=4)for(let h=0;h<2;h++){
 const [, ,root,fifth]=forgottenHarmony[row[h]]
 if(i===67&&h)continue
 note(0,h*4,root,soft?1.14:.88,soft?.68:.94)
 if(!soft&&(electric?h===1:i%2===1))note(0,h*4+(electric?3:2),fifth,electric?.24:.43,.62)
 }
 let line
 if(i<4)line=opening[i]
 else if(i>=43&&i<51)line=bridge[(i-43)%4]
 else if(i>=51&&i<59)line=bridge[4+i-51]
 else if(i>=59&&i<67)line=bridge[12+(i-59)%4]
 else if(i===67)line='33850000'
 else if(i>=122)line=['36636813','55775275','55523366','33663588','53535353','53850300'][i-122]
 else if(j<28&&i<92)line=j%2===0?'57381426':row[1]==='D'?'53381426':j%4===1?'52331853':'32385183'
 else line=['37386333','25257227','72223736','61335778','77311153'][(i-28)%64%5]
 for(let k=0;k<8;k++){
 if(line[k]==='0')continue
 if(electric&&(k===1||k===5||k===7&&i%2===0))continue
 if(!soft&&!electric&&k%4===2)continue
 const m=scale[line[k]],off=electric&&k%4===2?.5:0
 note(1,k+off,m,electric?.54:.47,(soft?.76:.62)*(k%4===0?1:.8))
 }
 }
}
function forgottenDrums(){
 for(let i=0;i<=128;i++){
 if(i<11||i>=43&&i<59||i===67||i>=68&&i<75||i>126)continue
 const fill=[11,27,42,66,75,91,106,116,121].includes(i)
 const big=i>=28&&i<43||i>=92&&i<122,level=big?.94:i>=59&&i<67?.58:.76
 if(lumi){
 const rows=fill?['------k---W-w---','--------t-----ss']:big?
 (i%2?['K-----k---K-----','--t-S---t---S-t-']:['K-----k-K-----w-','--t-S-t---t-S---']):
 ['K---------k-----','--t-----S-----t-']
 padBar(rows,i*8,level)
 }else{
 const row=fill?'---lH-lH':big?(i%2?'L-Hl-LH-':'L-H-LhHl'):'L--lH--h'
 ;[...row].forEach((c,k)=>{if(c!=='-')hit(1,+(c.toUpperCase()==='H'),i*8+k,0,.31,level*(c===c.toUpperCase()?1:.56))})
 }
 }
}
function playDrown(){
 total=103.26
 for(let i=0;i<=52;i++){
 const u=i*8,f=drownF(i),ch=f?(i===51?'Dsus':'D'):'openG'
 changes.push({t:when(u),ch})
 const pick=(k,str,v,len)=>pluck(ch,u+k,str,Math.min(i===52?total:when(u+8)-.205,when(u+k)+len),v)
 if(i<4)continue
 const root=f?'4':'6',full=root+'321'
 if(i===52){pick(0,full,.87,4.6);continue}
 if(i<22){
 pick(0,root+'2',.72,.91);pick(2,'3',.53,.55)
 pick(3,'21',.7,.73);pick(5,'3',.54,.47);pick(6,i%2?'32':'1',.63,.24)
 }else if(i>=44){
 pick(0,full,.81,1.4);pick(3,'3',.5,.52)
 pick(4,'2',.62,.62);pick(6,'1',.52,.23)
 }else{
 pick(0,full,.94,.81);pick(2,'32',.55,.4)
 pick(3,'21',.78,.39);pick(4,root,.71,.61);pick(6,'321',.73,.24)
 }
 }
 drownKeys(false)
}
function drownKeys(electric){
 for(let i=0;i<=52;i++){
 const u=i*8,f=drownF(i),root=f?41:46,fifth=f?48:41
 function play(hand,k,m,len,v,double=false){
 if(electric)return tine(hand,u+k,m,len,v,double)
 hit(2,hand,u+k,m,len,v)
 extra.at(-1).double=double
 }
 const low=(...args)=>play(0,...args),high=(...args)=>play(1,...args)
 if(i===52){low(0,46,3.55,.93);high(0,62,3.4,.74);break}
 if(i<22){
 // The chromatic pickup settles on Bb before the vocal comes in.
 low(0,46,.51,.97)
 if(i<4||!electric)low(3,46,.26,.65)
 low(4,50,.41,.83);low(6,48,.35,.68)
 if(electric&&i>=4&&i%2)low(7,45,.18,.55)
 }else if(i<44){
 low(0,f?41:38,electric?.58:1.16,.98)
 if(electric)low(3,fifth,.29,.72)
 low(electric?5:4,i%4===3?(f?41:38):root,.58,.82)
 if(i%4===3)low(6,f?46:43,.37,.72)
 }else{
 low(0,root,1.35,.81)
 if(i%2===0)low(5,fifth,.53,.57)
 }
 const line=drownTune[i-4]
 if(line){
 let prev
 for(const token of line.split(' ')){
 const k=+token[0],m=+token.slice(1)
 if(!electric||m!==prev)high(k,m,electric?.53:.91,k%2?.86:1,true)
 prev=m
 }
 }else if(i>=41){
 const arpeggio=f?[60,65,i===51?70:69,67,65]:[58,62,65,70,65]
 const rhythm=electric?[0,2,3,5,7]:[0,1,3,4,6]
 rhythm.forEach((k,n)=>high(k,arpeggio[i%2?4-n:n],.64,(n?.66:.81)*(i>=44?.83:1)))
 }else if(i===12||i===21){
 high(0,65,.46,.71);high(3,62,.61,.72);high(6,58,.36,.61)
 }else if(i===3)high(6,58,.34,.58)
 }
}
function drownDrums(){
 for(let i=0;i<=52;i++){
 const u=i*8,soft=i<4||i>=45,fill=[3,12,21,31,39,43,51].includes(i)
 if(!lumi){
 const pattern=i===52?'L-------':fill?'L--hL-lH':soft?'L--l----':i%2?'L-h-L-H-':'L-Hl--H-'
 ;[...pattern].forEach((c,k)=>{if(c!=='-')hit(1,+(c.toUpperCase()==='H'),u+k,0,.31,(c===c.toUpperCase()?.89:.54)*(soft?.7:1))})
 }else{
 const rows=i===52?['K---------------','T---------------']:fill?['K-----w-k---W---','----s-----t---ss']:
 soft?['K-----k---------','--------t-------']:i<22?['K-----k-----W---','--t-----S-----t-']:
 i%2?['K---------k---w-','--t-S-t-----S---']:['K-----k-K-------','--t-S-----t-S-t-']
 padBar(rows,u,soft?.67:.93)
 }
 }
}
function fallPercussion(){
 for(let i=0;i<80;i++){
 const u=i*8,j=i%24,odd=i%2,level=i>=78?.64:i<24?.82:.94
 if(j>=20&&j<23){
 if(j===21)continue
 if(lumi)padBar(['k---------------','------t---------'],u,.62)
 else hit(1,0,u,0,.31,.49)
 continue
 }
 if(!lumi){
 const row=j===23?'---H--lh':j>=16?'L--H--L-':odd?'L--H-l-h':'L-lH-h-l'
 ;[...row].forEach((c,k)=>{if(c!=='-')hit(1,+(c.toUpperCase()==='H'),u+k,0,.31,level*(c===c.toUpperCase()?1:.54))})
 continue
 }
 let rows=odd?['K---------k-----','--t---S---t---t-']:['K---k---------w-','------S---t---t-']
 if(i>=24&&i<72&&!odd)rows=['K---k-----W-----','--t---S-t---t--t']
 if(j===15||j===7)rows=['K---------w-w---','--t---S---t---ss']
 if(j>=16)rows=['K-----------k---','------S-------t-']
 if(j===23)rows=['------k-----w---','------------s-t-']
 padBar(rows,u,level)
 }
}
// Keep the two original piano parts so a live swap never rebuilds the
// guitar or percussion. Each player has a separate set of key events.
let pipNotes
function keyboardScore(){
 tracks[2].length=tracks[3].length=0
 for(let i=extra.length-1;i>=0;i--)if(extra[i].part===2)extra.splice(i,1)
 if(song===3)return changes.forEach(({ch},i)=>godsKeys(i,ch))
 if(!kit){
 for(const e of pipNotes){tracks[2+e.hand].push(e);extra.push(e)}
 return
 }
 if(song===9)sideKeys(true)
 else if(song===8)waveKeys(true)
 else if(song===7)forgottenKeys(true)
 else if(song===6)drownKeys(true)
 else if(song===4)kitCome()
 else kitFall()
}
function tine(hand,u,m,len,v,double=false){
 hit(2,hand,u,m,len,v)
 const e=extra.at(-1)
 e.id='tine-'+hand+'-'+m;e.tine=true;e.double=double
}
// Retain the contour of the sung line. Leave repeated syllables under
// one key and bring the melody forward automatically in instrumental mode.
function kitVocal(start,limit){
 let prev
 for(const e of pipNotes){
 if(!e.double||e.t<when(start)||e.t>=when(limit))continue
 const u=Math.round(e.t/step)
 if(prev&&e.m===prev.m&&e.t-prev.t<=2*step&&u%4)continue
 tine(1,u,e.m,step*2.8,u%4?.88:1.04,true)
 prev=e
 }
}
function kitCome(){
 kitVocal(0,384)
 // The break starts alone on the keys, then opens into a call and response.
 const bridge=[
 '0C 2G 3E 6D','0E 3B 5G 7E','0C 1D 3E 5G 6E',
 '0B 2G 3F 6E','0G 3E 4D 5C 7b','0C 3G 5B 6G',
 '0F 2D 3b 5D 7F','0E 1C 3b 4C 6E','0A 3G 5E 7C',
 '0F 1E 3C 5E 6F','0D 2F 3G 5B 6G 7F']
 const pitch={b:58,C:60,D:62,E:63,F:65,G:67,A:68,B:70}
 const harmony={Am:[48,43,60,63,67,70],openG:[46,41,58,62,65,67],
 addF:[44,51,60,63,68,70],C:[39,46,58,63,67,70]}
 for(const [i,{ch}] of changes.entries()){
 const u=i*8,[root,fifth,a,b,c,d]=harmony[ch]
 const low=(j,m,l,v)=>tine(0,u+j,m,l,v),high=(j,m,l,v)=>tine(1,u+j,m,l,v)
 if(!i)continue
 if(i===109){low(0,46,2.65,.86);high(0,58,2.6,.88);break}
 if(i===48){high(2,67,.58,.69);high(5,63,.49,.66)}
 if(i===49){low(0,root,.65,.91);high(0,63,.39,.89);high(2,58,.96,.63);continue}
 if(i>=50&&i<=60){
 low(0,root,1.46,.71)
 if(i>=55)low(5,fifth,.48,.59)
 for(const token of bridge[i-50].split(' ')){
 const j=+token[0]
 high(j,pitch[token[1]],.72,j%2?.85:1.01)
 }
 continue
 }
 low(0,root,i<25?1.04:.56,.9)
 if(i>=25)low(3,fifth,.31,.62)
 low(i<25?5:6,i<25?fifth:root,.39,.71)
 if(i===61)kitVocal(488,664)
 if(i>=83){
 const pass=Math.floor((i-83)/8)
 const notes=[[a,b,c,d,c],[c,b,a,b,c],[d,c,b,a,b],[c,b,a,c,b]][pass]
 const rhythm=i%2?[0,2,3,5,7]:[0,1,3,4,6]
 rhythm.forEach((j,n)=>high(j,notes[n],.57,j%3?.77:.98))
 }
 }
}
function kitFall(){
 kitVocal(0,592)
 // Follow the guitar's 3+2+3 phrasing. Add a passing tone in the
 // second verse and a little more motion on the last trip through.
 for(let i=0;i<80;i++){
 const u=i*8,j=i%24,verse=Math.floor(i/24)
 const low=(k,m,l,v)=>tine(0,u+k,m,l,v*(j>=20?.76:i>=72?.81:1))
 if(j<16){
 if(i%2){
 low(0,43,.84,.93);low(3,41,1.08,.82)
 if(verse===1||verse===2)low(6,48,.53,.57)
 }else{
 low(0,36,.93,.98)
 if(verse===2)low(2,40,.29,.61)
 low(3,43,.56,.73);low(5,45,.94,.87)
 }
 }else if(j===16||j===18||j===20){
 low(0,36,1.61,.9)
 if(j!==20)low(5,40,.69,.67)
 }else{
 low(0,j===21?45:j>=22?41:43,.9,.95)
 low(3,j>=21?43:41,1.19,.8)
 if(j<20)low(6,j===19?47:43,.49,.71)
 }
 }
 // A descending reply over each pair of bars, resolving to middle C.
 const ending=[
 [64,67,71,69,64],[65,64,60,59],[60,64,67,72,69],
 [67,62,65,59],[64,67,62,64,60],[59,62,65,62,59]]
 ending.forEach((line,i)=>{
 const rhythm=line.length===4?[0,3,5,7]:[0,2,3,5,7]
 line.forEach((m,n)=>tine(1,592+i*8+rhythm[n],m,1.02,(n?.8:.99)*(1-i*.049)))
 })
 tine(0,640,36,3.7,.82);tine(1,640,60,3.9,.82)
}
// Vocal buffers are in the same order as the recordings in core.js and the three additional song files.
const vocalTakes={3:[3,6,7],4:[4,8,11],5:[5,9,10],6:[12,13,14],7:[15,16,17],8:[18,19,20],9:[21,22,23]}
// Greg plays the same changes as Mira, with his own voicings and rhythm.
// Both parts run against the same clock so a held note survives a live swap.
Object.assign(shapes,{Am7:[21,42],D2:[32,0,23],Cadd9:[42,53,23,13]})
function electricScore(){
 choosePart(1)
 events.length=attacks.length=grips.length=0
 const bass={C:5,Cmaj7:5,Cadd9:5,Am:5,Am7:5,Gs:6,G6:6,openG:6,Dm:4,Fmaj7:4,addF:4,D:4,D2:4,Dsus:4}
 for(let i=0;i<changes.length;i++){
 const {t,ch}=changes[i],u=Math.round(t/step),bar=Math.floor(u/8)
 const next=changes[i+1],cut=next?next.t-.21:total
 let chord=ch
 if(song===9&&ch==='C'&&i%5===0&&next)chord='Cadd9'
 if(song===9&&ch==='addF'&&i<78)chord='Fmaj7' 
 if(song===8&&ch==='C'&&i%4===2)chord='Cadd9'
 if(song===8&&ch==='D'&&i%8===0)chord='D2' 
 if(song===7&&ch==='Am'&&bar%2)chord='Am7'
 if(song===7&&ch==='C'&&bar>=43&&bar<67)chord='Cmaj7' 
 if(song===3){
 if(ch==='C'&&i%4===0)chord='Cmaj7'
 if(ch==='Am')chord='Am7'
 if(ch==='Gs'&&i%2===0)chord='G6'
 }else if(song===4&&i>=25&&i<83&&ch==='C')chord='Cadd9'
 else if(song===5&&ch==='Am'&&bar>=24)chord='Am7'
 else if(song===6&&ch==='D'&&i%4===1)chord='D2'
 grips.push({t,ch:chord})
 const root=bass[chord]
 const play=(j,strings,v,d)=>pluck(chord,u+j,strings,Math.min(cut,when(u+j)+d),v)
 if(song===9&&next){sideElectric(i,play);continue}
 if(song===8&&next){waveElectric(i,play);continue}
 if(song===7&&next){
 const h=u%8===4
 if(bar===67&&h||bar<3)continue
 const s=forgottenHarmony[forgottenBar(bar)[+h]][1]
 if(bar>=43&&bar<68||bar>=122){
 play(0,s+'2',.78,1.02);play(2,h?31:1,.65,.39)
 }else if(bar>=28&&bar<43||bar>=92&&bar<122){
 play(0,s+'3',.91,.71);play(1,21,.78,.24);play(2,32,.72,.26)
 }else{
 play(0,s,.9,.97);play(1,h?31:32,.72,.44)
 play(2,h?2:1,.65,.35)
 }
 continue
 }
 if(!next){
 // Let the final chord unfold from the thumb to the high E.
 play(0,root+'3',.94,2.6);play(1,2,.8,2.4);play(2,1,.78,2.3)
 if(song===3||song===4)play(8,root+'321',.65,2.6)
 continue
 }
 if(song===3){
 const quiet=i>=43,hook=i<18||i>=27&&i<35
 if(quiet){
 play(0,root+'2',.64,1.24);play(3,3,.51,.68)
 if(i%2===0)play(5,21,.56,.48)
 }else if(hook){
 // A clipped response on the offbeat against the sustained bass note.
 play(0,root+'31',.93,1.05);play(1,2,.7,.36)
 play(3,321,.78,.24);play(4,root,.76,.7)
 play(5,i%2?32:21,.85,.43);play(6,i%2?1:3,.61,.24)
 }else{
 play(0,root+'21',.87,.94);play(2,3,.63,.6)
 play(4,32,.76,.32);play(5,1,.74,.46)
 }
 }else if(song===4){
 if(i===0){play(5,3,.59,.47);play(6,21,.62,.25)}
 else if(i===49)play(0,root+'32',.89,.51)
 else if(i>=50&&i<=60){
 if(i>=53)play(0,root+'2',.7,1.4)
 if(i>=57)play(5,31,.61,.46)
 }else if(i>=83){
 play(0,root+'31',.82,1.26);play(2,2,.66,.7)
 play(4,3,.68,.73);play(6,21,.67,.27)
 }else{
 play(0,root,.97,.97);play(1,32,.77,.32)
 play(3,21,.88,.27);play(4,root+'3',.83,.65)
 if(i>=25)play(5,2,.62,.37)
 play(6,i%2?31:21,.73,.24)
 }
 }else if(song===5){
 const n=Math.round((next.t-t)/step),v=bar%24>=20?.78:bar<24?.9:1
 // Follow the short, uneven changes with a rising finger roll.
 if(n===1){play(0,2,.57*v,.15);continue}
 play(0,root+(n>2?'3':'2'),.96*v,1.42)
 play(1,n===2?3:2,.72*v,1.1)
 if(n>=3)play(2,1,.78*v,.94)
 if(n>=5)play(3,32,.68*v,.68)
 if(n>=7){play(5,root,.68*v,.85);play(6,21,.73*v,.51)}
 }else if(i>=4){
 if(i<22){
 play(0,root+'2',.9,.58);play(2,31,.81,.24)
 play(4,32,.73,.42);play(5,1,.64,.4);play(6,3,.7,.22)
 }else if(i<44){
 play(0,root+'321',.94,.61);play(2,3,.64,.39)
 play(3,21,.84,.21);play(5,root+'3',.83,.4);play(6,21,.71,.23)
 }else{
 play(0,root+'2',.84,1.15);play(2,3,.68,.73)
 play(4,1,.75,.64);play(6,2,.59,.23)
 }
 }
 }
 for(const e of events)e.electric=true
 choosePart(+(singer===1))
}
function setScore(index){
 choosePart(0)
 singer=preferredSinger
 kit=preferKit
 lumi=preferLumi;capo=index===8?4:(index===4||index===6)?3:0
 song=index;step=song===9?.25:song===8?30/140:song===7?.3125:song===3?.24:song===4?.25:song===6?30/130:30/82;bar=8*step
 for(const line of [events,attacks,extra,changes,...tracks])line.length=0
 if(song===9)playSide()
 else if(song===8)playWave()
 else if(song===7)playForgotten()
 else if(song===6)playDrown()
 else if(song===5)playFall()
 else if(song===4)playCome()
 else playGods()
 electricScore()
 if(song!==3){
 pipNotes=extra.filter(e=>e.part===2)
 if(kit)keyboardScore()
 }
 percussionScore()
}
// Pitch and RMS of the wordless lead, 50 Hz starting at 1:08.
const humming=Uint8Array.from(atob("dad1pHWfdpV2iXZ6dmx2YHZYdVd1W3VidWl2bHZpd2J3WHhPeEd4P3g4dzB3JnYcdRN1DHQHdARzAnMBcwFyAXIBcgFxAXEBcQFxAHEAcQByAHIBcgFyAXEBcAFvAW4BbQFsAWwBbAFsAW0BbQFtAW0BbgFuAm4EbwhxEHIcdC51Q3ZXdml2dXZ9doB2gXaAd3x3dnhueWJ6VHxFfzeCLYYpiS6MO45MkF+RbpJ4k32UfpV/l3+ZgJuDnYafiqCNoY6ijqKNooyiiqKJoomiiqKMoo6ijqKMoomihKN/o3ykeaV2pnKobKpjrFivTLFFske0VLVstYq2pra8t8q4z7nQuc66zbnOudG41LfVtdG0xbKwr5KscKpPpzilL6Q4o1Cic6KZobigzp/and6b3JnXltCUyZLEkMGPwI/Aj7+PvY+5j7WQtJC1kLeQuZG3kbSRr5GqkaaRpJGjkaORo5GhkZ2RmJGVkZOQlZCZkJ+PpY6qjayLrIqriKuGrIWthbCEs4S2g7mCu4G+fsB8wnjEdcVxxW7Da79pume2ZbNksWOwYa9grF+nXqFdnFuZW5ZalVmVWZRYk1iRV49XjlaNVo1VjFSJVINTfVR1VG5VaFZjV2FXZVhuWHxYjFibWKZZrVmuWqtbpF2bX5FhiWOCZH1leGV0ZW9laWVjZV5lWWRWZFNkUWVOZUtlSmVLZU1lUGVUZVhlXGVfZWJlZWVoZWtlbGVsZWtlamVpZWhlaGVnZWRlX2VZZVVlVGVVZVZlV2ZWZlRmUmZQZk5mTGZLZktmS2ZNZ1BmUmZUZlZlV2NXYlhfV11XWlZYVlZXVVlVW1VeVmBXYlhkWmVcZV5kX2JhYmJjY2ZkaWVsZW5mbWZrZmlmZmZjZmFmYmZkZmlmb2d1Z3hoeWl4anRrcG1rb2ZwYXJcc1h0VnVWdll3XHdfd2J3ZXZpdnB2d3aAdod3jneTd5Z3lneTd4x3gHdxeGF3U3dId0F3PXc5dzV3MXcsdyd3JHcidx93HHcYdxR3EHgMegp9CIEHhweOB5YIngymFawksjq1U7dquXy5iLmNuY+4kLiRt5O2mbahtay1ubTGs9Ky3bHmr++t+Kv/qv+o/6f/pv+l/6X/pP+k/6P/pP+k/6X/pv+n/6j/qf+p/6n/qf+p/6n/qf+o/6j/p/+m96XrpOCj1qPOosiiwqG8obaisKKroqeipaKnoqqir6Ozo7altqazqK+rqq2nsKSzpLWltqm4rbmyube5urm8uLu4ube4tri1uLS6tLqzurO4s7SzsLOstKi1pLaft5q4lbiPuYq5hbqCuX+5frd9tX2zfLB6rXmreal6qH2ngKaDpoaliaOMopCflJ2amqCYpZaplayUrZOtk6uTppKbkoySeZFnkV+RY5B1kI2QpZC2kb2Ru5G0kquSo5Kfkp2RnZGckJqQlpCRkI2QiZCFkH+QdpBtkGSQXZBZkFiQWpBckF6QX5BhkGOQZpBokGqQa5BrkGqRZpFfkVORQ5EykSGRFZIMkgeSBJEDkQKQAo4BjQGKAYgBhAGAAXsCdgVyDG4YaytpRWhhaHpojGmWa5ptnHCccpx0nHWcdZx1m3WadJdzlHGQb41tiWuGaYNngGZ/ZIBjgWKEYodhiGCHXoVdgVt/Wn5ZgViEV4hXjFePWJJYlVqXW5hdmF6VYJFiimODZHtldWZvZ2pnZmdjZmJmY2ZlZmdmamZuZ3FndGd3Z3lnemZ7Zn1mfmZ/ZoFmgmaDZoRmg2aBZn9mfmZ8ZntmemZ6ZnlmeWZ6Zntme2Z6ZnhmdmZzZm9ma2ZnZmNmY2ZlZmlmb2ZzZXZkeGN4YXZfclxtWmhYZVZlVWZVaVVrVm1WblhtWWxbal1nX2ZhZmJpY25kcWVyZXBlbGVoZWVlZWVlZWdlaWVrZWxmbWZtZm1nbWhramhrY21bb1JxSnJGc0h0THVSdVR2UnZMdkR2O3c0dy93K3codyd3J3codil2KnYq"),c=>c.charCodeAt(0))
const humStarts=[69.27,69.68,70.45,70.96,71.93,72.79,74.19,74.93,75.94,76.49,77.34,78.23,79.79,80.64]
// Pitch of Olga's extended closing line, smoothed and sampled at 20 Hz.
const comeRise=Uint8Array.from(atob("GxMNCAYEAwICAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAwcNFiIwP01ZY2ltb25samhoaWttb3BxcXFwbmxpZ2ZnaGttb29vbm1tb3F1eoCHjpSan6Klp6ipqqqqqampqamopqOemI+EeW1jW1ZUVVhbXVtXT0Y8NC0pJiUkJCQkJCMjIiIlKzZHX3qXscjZ5e7z9vj5+vn38+vh1Ma5sKmnpqeoqqurq6uqqainpaOhoJ6enp+fn5+goaOlpaKajHlkUUZFUWmIqcbd7PX6/P3+/v39/f38/Pz8+/r49vTy8vLz9ff49/b08e3n39XKvrOqpKCfnp6foKChoqOjo6KhoJ2ZlI2FfHJoXlVMRD01LSYfGRINCAUDAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIFCREcKTlIVmFqcHN1d3d4eHh4d3d3dnV0c3FvbGppamtsbW1tbGtqampqamtsbW9xcnJxcXFxcXFxcXFxcXFyc3R1dXNxbWdgWVJMSUlOVV5pdYGPn6+/ztvl7fL2+Pr7/P39/v7+/v79/fz8+/v8/Pz8/Pv7+/z8/P38/Pz7+/v7+/v7+/v7+vr6+vv7+/v6+vn5+fr6+/z8/f39/f37+PPt5NvSy8bCvLWqmIJoTzouLTdKZIGgvNPk8Pf7+/n069/QwLGkmpKNioiHhYOAfXt7fH+BgX52alpINycaEQoGAwIBAAAAAAAAAAAAAAEBAgICAgEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEDBw8dMk5vkrLM3unv8PHx8fL09ff4+fr7/Pz8/Pv7+/v6+vn59/b08/Pz8/Pz8/P09PX19vb39/j4+fn49vPs4tXIvLe4wMzZ5e3x8/Py8fLz9ff4+fj39/b19PPy8O3p5eHg4OTq8PX5/Pz8+/n39fPy7+vk2cu7q56VjouIhHxwX0w5KBsRCgYDAQEAAAAAAAABAQIDBQYGBgUEAwICAwYNGClAWnSJl5yWiXdlWVNUWmFna21xd4GSprrL1dXKt6CKeXFxd36EiIqMkpyrusbKxbmomIuDgH+AgH9+fHl4dnV0c3JxcXJ1eX+Hj5ifpaqsrKuppZ+ZkYh+dW1panF8iJKXlpGLh4iMlJ+qs7q+wL+9u7q5uLi6vsXN19/m6+/y9Pb4+fv8/P39/f39/v7+/v79/f39/f39/Pz8+/r28OXVwaqReF9HMR8SCgcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="),c=>c.charCodeAt(0))
