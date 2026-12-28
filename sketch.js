/* Original, intentionally imperfect engineering notebook drawings. No network dependency. */
window.drawProjectSketch = function(key,canvas,ink='#354839'){
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const W=440,H=295;canvas.width=W*2;canvas.height=H*2;ctx.scale(2,2);ctx.clearRect(0,0,W,H);
  let state=17+[...key].reduce((a,c)=>a+c.charCodeAt(0),0);
  const rnd=()=>((state=(state*1664525+1013904223)>>>0)/4294967296-.5);
  ctx.strokeStyle=ink;ctx.fillStyle=ink;ctx.lineCap='round';ctx.lineJoin='round';
  function line(points,width=1.65,closed=false){
    for(let pass=0;pass<2;pass++){ctx.globalAlpha=pass?.46:.92;ctx.lineWidth=width*(pass?.62:1);ctx.beginPath();
      points.forEach((p,i)=>{const x=p[0]+rnd()*2.5,y=p[1]+rnd()*2.5;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});if(closed)ctx.closePath();ctx.stroke()}
    ctx.globalAlpha=1;
  }
  function seg(x,y,a,b,w){line([[x,y],[a,b]],w)}
  function box(x,y,w,h){line([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],1.65,true)}
  function oval(x,y,rx,ry){let pts=[];for(let i=0;i<=38;i++){const a=i/38*Math.PI*2;pts.push([x+Math.cos(a)*rx,y+Math.sin(a)*ry])}line(pts,1.55,true)}
  function hatch(x,y,w,h,spacing=10){ctx.save();ctx.globalAlpha=.27;ctx.lineWidth=.8;ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();for(let i=-h;i<w;i+=spacing){ctx.beginPath();ctx.moveTo(x+i,y+h);ctx.lineTo(x+i+h,y);ctx.stroke()}ctx.restore();}
  function fill(x,y,w,h,color){ctx.save();ctx.fillStyle=color;ctx.globalAlpha=.25;ctx.fillRect(x,y,w,h);ctx.restore()}
  function text(t,x,y,size=22,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=ink;ctx.font=size+'px "Patrick Hand","Caveat","Segoe Print",cursive';ctx.globalAlpha=.92;ctx.fillText(t,0,0);ctx.restore()}
  function arrow(x,y,a,b){seg(x,y,a,b,1.3);const angle=Math.atan2(b-y,a-x);seg(a,b,a-12*Math.cos(angle-.45),b-12*Math.sin(angle-.45));seg(a,b,a-12*Math.cos(angle+.45),b-12*Math.sin(angle+.45))}
  function chip(x,y,w,h){box(x,y,w,h);for(let i=1;i<6;i++){let xx=x+w*i/6;seg(xx,y,xx,y-12);seg(xx,y+h,xx,y+h+12)}for(let i=1;i<5;i++){let yy=y+h*i/5;seg(x,yy,x-12,yy);seg(x+w,yy,x+w+12,yy)}hatch(x+4,y+4,w-8,h-8,9)}
  function wheels(){for(const [x,y] of [[114,207],[185,231],[292,206],[347,177]]){oval(x,y,20,24);oval(x,y,11,16);for(let j=0;j<5;j++)seg(x-13,y-15+j*7,x+13,y-12+j*7,.8)}}
  switch(key){
  case 'robot':
    line([[83,173],[257,116],[369,170],[194,235],[83,173]],2);line([[83,173],[83,192],[194,252],[369,188],[369,170]],1.5);hatch(105,176,68,20);wheels();
    line([[112,165],[112,75],[279,26],[279,117]],2);line([[199,206],[199,114],[363,62],[363,163]],2);seg(112,75,199,114,2);seg(279,26,363,62,2);seg(112,83,279,34,1.5);seg(199,122,363,70,1.5);
    box(225,88,35,29);seg(242,118,242,161,2);box(229,160,25,15);seg(132,161,298,112);seg(176,193,340,145);
    text('X / Y / Z',19,43,21,-.08);arrow(102,48,142,76);text('gantry',305,28,20,-.07);arrow(321,34,298,59);text('mobile base',18,270,21,-.05);arrow(127,252,150,215);break;
  case 'eco':
    line([[27,105],[158,75],[199,147],[65,173]],2,true);fill(59,107,104,45,'#718c8f');
    for(let i=1;i<4;i++){seg(27+i*33,105-i*7.5,65+i*33,173-i*6.5)}for(let i=1;i<3;i++){seg(27+i*13,105+i*23,158+i*14,75+i*24)}seg(85,173,85,195);seg(158,156,158,185);
    arrow(205,136,247,136);box(251,104,81,72);box(263,115,57,20);text('MPPT',264,160,20);arrow(292,178,292,218);box(251,222,78,43);box(264,215,13,7);box(304,215,13,7);text('12V',271,250,22);text('220 W',30,69,23,-.05);text('solar',51,229,21);chip(365,120,43,39);arrow(334,139,352,139);text('PCB',359,190,20,-.08);oval(60,33,16,16);for(let i=0;i<8;i++){let a=i*Math.PI/4;seg(60+Math.cos(a)*23,33+Math.sin(a)*23,60+Math.cos(a)*31,33+Math.sin(a)*31)}break;
  case 'future':
    box(102,24,230,230);box(111,34,212,188);hatch(113,36,208,11,7);text('future.me',130,74,29,-.025);text('make it count.',131,104,25);box(130,119,176,26);text('today / routines',139,138,20);box(130,153,83,48);box(223,153,83,48);text('focus',146,181,22);text('notes',238,181,22);for(let j=0;j<3;j++)oval(194+j*25,236,5,5);text('e-ink',7,106,20,-.08);arrow(60,109,105,112);text('offline',343,194,20,.03);arrow(345,178,322,162);break;
  case 'film':
    line([[60,94],[173,94],[193,72],[266,72],[284,94],[367,94],[367,217],[60,217]],2,true);box(70,109,84,70);box(78,117,68,53);oval(246,155,55,55);oval(246,155,43,43);oval(246,155,30,30);hatch(290,110,65,90,9);box(315,103,35,20);oval(92,194,6,6);seg(81,85,137,85,2);text('viewfinder',23,62,21,-.06);arrow(107,64,106,119);text('lens',296,255,23,-.06);arrow(296,239,269,199);text('film color',135,265,21,-.04);break;
  case 'minitv':
    line([[78,50],[338,50],[351,194],[66,194]],2,true);box(90,65,196,113);fill(92,67,192,109,'#6d8b8d');line([[99,153],[146,114],[177,138],[224,94],[277,146]],1.5);oval(315,89,14,14);oval(319,132,14,14);for(let i=0;i<4;i++)seg(306,157+i*5,331,157+i*5);seg(200,50,162,13);seg(200,50,242,12);seg(99,194,86,214);seg(320,194,331,214);box(111,232,218,38);for(let x=122;x<320;x+=12){oval(x,241,1.5,1.5);oval(x,260,1.5,1.5)}chip(180,239,48,24);text('LCD',14,95,22,-.09);arrow(54,98,92,100);text('Pi',351,257,22);arrow(345,248,225,250);break;
  case 'microgrid':
    line([[0,151],[73,79],[136,116],[209,43],[279,113],[339,69],[440,157]],2);line([[0,178],[87,156],[170,184],[276,145],[440,173]],1.4);oval(68,49,19,19);
    line([[31,195],[139,178],[160,222],[52,237]],2,true);for(let i=1;i<4;i++)seg(31+i*27,195-i*4,52+i*27,237-i*4);seg(42,215,149,198);
    for(const [x,y] of [[220,203],[297,191],[340,222]]){box(x,y,34,30);line([[x-4,y],[x+17,y-18],[x+38,y]],1.65);box(x+12,y+13,9,17)}seg(384,147,384,235,2);oval(384,147,5,5);seg(384,147,411,125,2);seg(384,147,361,123,2);seg(384,147,381,181,2);text('sunlight',13,270,20);arrow(130,263,192,233);text('community',231,268,20,-.02);break;
  case 'contest':
    line([[45,178],[220,143],[335,190],[157,242],[45,178]],2,true);for(const [x,y] of [[77,208],[165,248],[302,215]]){oval(x,y,24,24);oval(x,y,12,12)}seg(192,164,253,65,4);seg(253,65,312,111,4);oval(253,65,9,9);line([[312,111],[347,95],[369,111],[352,124]],3);line([[312,111],[344,140],[373,132],[358,116]],3);text('gripper',279,51,23,-.06);arrow(344,56,345,98);text('Arduino',68,125,20);arrow(136,127,172,157);break;
  case 'vex':
    line([[76,107],[292,65],[366,187],[148,231]],2,true);line([[108,118],[276,85],[334,174],[169,206]],1.5,true);for(const [x,y] of [[86,142],[142,217],[292,95],[350,177]]){oval(x,y,20,31);oval(x,y,11,18)}chip(188,126,55,42);seg(192,136,121,114);seg(240,144,320,166);text('drive',22,58,21,-.08);arrow(77,67,107,123);text('control',275,247,21);arrow(272,232,233,165);break;
  case 'fpga':
    chip(137,62,162,140);text('FPGA',178,135,30);text('logic',190,161,21);for(let i=0;i<3;i++){box(16,55+i*69,62,35);arrow(78,72+i*69,126,85+i*47);box(366,55+i*69,57,35);arrow(313,86+i*47,366,72+i*69)}text('inputs',9,34,20);text('outputs',348,31,20);text('test / verify',157,257,23,-.035);break;
  default:
    box(47,45,128,97);box(57,54,107,74);text('mini TV',70,92,22);box(245,26,111,144);box(253,34,96,116);text('e-ink',266,78,21);oval(299,157,5,5);box(112,191,127,72);oval(195,226,25,25);text('make',275,226,28,-.09);arrow(270,215,232,192);text('small things',251,256,23,-.07)
  }
};
