/* Bonequinhos e cenários desenhados em SVG (arte própria). Palco: 360 x 240. */
var LOOK = {
  savio:{skin:"#d39a72", shade:"#b97f58", hair:"#2b1a12", shine:"#6b4633", shirt:"#211f27", pants:"#33405f", lip:"#a5524c"},
  nathy:{skin:"#b27750", shade:"#94603e", hair:"#1d100c", shine:"#6a4332", shirt:"#f4ead9", pants:"#46628f", lip:"#c4566a"}
};

function circle(x,y,r,f,extra){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(extra||'')+'/>';}
function rect(x,y,w,h,f,r,extra){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+f+'" '+(extra||'')+'/>';}
function path(d,f,extra){return '<path d="'+d+'" fill="'+f+'" '+(extra||'')+'/>';}
function heart(x,y,s,f){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 6C-12-3-6-12 0-5C6-12 12-3 0 6Z" fill="'+f+'"/>';}

function line(d,c,w,extra){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+(extra||'')+'/>';}
function oval(x,y,rx,ry,f,extra){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+(extra||'')+'/>';}

/* braço saindo do ombro (x,y) até a mão (dx,dy) */
function arm(L,x,y,dx,dy,wave){
  var d="M0 0Q"+(dx*.75)+" "+(dy*.35)+" "+dx+" "+dy;
  return '<g transform="translate('+x+' '+y+')"><g'+(wave?' class="wave"':'')+'>'+
    line(d,L.skin,9.5)+circle(dx,dy,6,L.skin)+line("M0 0Q"+(dx*.3)+" "+(dy*.14)+" "+(dx*.4)+" "+(dy*.34),L.shirt,13)+'</g></g>';
}

/* origem do boneco = pés (0,0). inner: lado do parceiro (1 ou -1) */
function doll(who, o){
  var L=LOOK[who], n=who==="nathy", s="", inner=o.inner, k, i;

  s+=oval(0,4,32,6,"#000",'opacity=".22"');

  if(n){ /* cabelo comprido, atrás do corpo */
    s+=path("M-30-100C-48-84-44-60-47-40C-40-28-26-30-22-44L22-44C26-30 40-28 47-40C44-60 48-84 30-100Z",L.hair);
    for(k=-1;k<=1;k+=2) for(i=0;i<3;i++){
      var x=k*(24+i*8), c="M"+x+" "+(-88+i*5)+"q"+(7*k)+" 8 0 15q"+(-7*k)+" 8 0 15q"+(7*k)+" 7 0 13";
      s+=line(c,L.hair,9.5)+line(c,L.shine,1.6,'opacity=".7"');
    }
  }

  /* pernas e tênis */
  [-8,8].forEach(function(x,j){
    s+='<g transform="translate('+x+' -26)"><g class="leg'+(j?' two':'')+'">';
    if(o.sit) s+=line("M0 2Q"+(x*.9)+" 4 "+(x*.9)+" 22",L.pants,13)+oval(x*.9,25,9,5.5,"#1b1a20")+line("M"+(x*.9-7)+" 29h14","#fff",2.4);
    else s+=line("M0 2V20",L.pants,13)+oval(x*.15,23,9,5.5,"#1b1a20")+line("M"+(x*.15-7)+" 27h14","#fff",2.4);
    s+='</g></g>';
  });

  /* braço de fora */
  var w=n?17:22;
  s+=arm(L,-inner*(w-4),-50,-inner*(o.wave?17:10),o.wave?-12:25,o.wave);

  /* tronco */
  s+= n ? path("M-15-58Q0-62 15-58Q20-40 21-22Q0-17-21-22Q-20-40-15-58Z",L.shirt)+line("M-8-58Q0-50 8-58","#d9b9a4",2)
        : path("M-22-56Q0-64 22-56Q27-38 22-22Q0-17-22-22Q-27-38-22-56Z",L.shirt)+heart(9*-inner,-39,.95,"#e23e57");
  s+=rect(-6,-62,12,9,L.shade,4);

  /* braço do lado do parceiro */
  var reach = o.pose==="abraco" ? [inner*24,4] : o.pose==="maos" ? [inner*22,17] : [inner*9,25];
  s+=arm(L,inner*(w-4),-50,reach[0],reach[1],false);

  /* cabeça */
  s+=circle(-28,-82,6,L.skin)+circle(28,-82,6,L.skin);
  s+=n?path("M-28-90C-30-64-16-55 0-55C16-55 30-64 28-90C28-124-28-124-28-90Z",L.skin)
      :path("M-29-90C-31-62-16-53 0-53C16-53 31-62 29-90C29-124-29-124-29-90Z",L.skin);

  if(n){ s+=circle(-29,-74,2.6,"#f0c05a")+circle(29,-74,2.6,"#f0c05a"); }
  else{ /* barba cheia */
    s+=path("M-29-84C-31-58-17-48 0-48C17-48 31-58 29-84C25-74 20-69 12-72Q6-75 0-72Q-6-75-12-72C-20-69-25-74-29-84Z",L.hair);
    s+=line("M-20-62l3 5M-9-56l2 5M9-56l-2 5M20-62l-3 5",L.shine,1.4,'opacity=".8"');
  }

  /* rosto */
  s+=line(n?"M-17-93q6-4 12-1M5-94q6-3 12 1":"M-18-94q6-3 13 0M5-94q7-3 13 0",L.hair,n?2.2:3.6);
  s+='<g class="blink">';
  [-11,11].forEach(function(x){
    s+=oval(x,-83,4.6,5.6,"#1c0e08")+circle(x+1.6,-85.2,1.8,"#fff")+circle(x-1.6,-80.8,.8,"#fff");
    if(n) s+=line("M"+(x+(x<0?-4:4))+" -87l"+(x<0?-3.5:3.5)+" -2.5","#1c0e08",1.8);
  });
  s+='</g>';
  s+=oval(-19,-73,5,3.2,"#e8606a",'opacity=".42"')+oval(19,-73,5,3.2,"#e8606a",'opacity=".42"');
  s+=line("M-2.5-76q2.5 2.5 5 0",L.shade,2);
  if(n) s+=path("M-8-69Q0-67 8-69Q6-60 0-60Q-6-60-8-69Z",L.lip)+path("M-6.5-68.3Q0-66.8 6.5-68.3Q4-65 0-65Q-4-65-6.5-68.3Z","#fff");
  else s+=path("M-9-66Q0-64 9-66Q7-57 0-57Q-7-57-9-66Z",L.lip)+path("M-7.5-65.3Q0-63.8 7.5-65.3Q5-61.5 0-61.5Q-5-61.5-7.5-65.3Z","#fff")+path("M-12-68Q-5-75 0-70Q5-75 12-68Q5-66 0-68Q-5-66-12-68Z",L.hair);

  /* cabelo da frente */
  if(n){
    s+=path("M-30-84C-38-126 36-130 31-84C27-98 18-106 6-109C0-99-18-97-30-84Z",L.hair);
    for(k=-1;k<=1;k+=2){
      var f="M"+(k*27)+" -100q"+(8*k)+" 9 1 17q"+(-7*k)+" 8 1 16q"+(6*k)+" 7 0 13";
      s+=line(f,L.hair,8)+line(f,L.shine,1.5);
    }
    s+=line("M-20-107q10-9 24-6M10-112q11 2 15 12",L.shine,2.4,'opacity=".8"');
  }else{
    s+=path("M-30-86C-34-108-24-116-12-116L14-116C28-114 34-104 30-86C28-96 24-100 18-101Q0-106-18-101C-24-100-28-96-30-86Z",L.hair);
    [[-22,-106,8],[-12,-113,9],[0,-116,10],[12,-114,9],[22,-107,8],[-5,-108,8],[8,-107,8]].forEach(function(c){
      s+=circle(c[0],c[1],c[2],L.hair)+line("M"+(c[0]-4)+" "+(c[1]-1)+"q3-5 8-2",L.shine,1.8);
    });
    /* fones no pescoço */
    s+=line("M-19-52Q0-37 19-52","#565a66",4.5)+oval(-20,-55,6,8,"#2c2e36",'transform="rotate(-20 -20 -55)"')+oval(20,-55,6,8,"#2c2e36",'transform="rotate(20 20 -55)"');
  }
  return s;
}

var SCENES = {
  pc:function(){return rect(0,0,360,240,"#1c1633")+rect(0,185,360,55,"#2a2145")+
    rect(24,120,96,62,"#0e0c18",6)+rect(30,126,84,50,"#2f6d8f",3)+rect(240,120,96,62,"#0e0c18",6)+rect(246,126,84,50,"#8f3a62",3)+
    rect(18,190,110,10,"#4a3a6b",3)+rect(232,190,110,10,"#4a3a6b",3)+
    /* spray de arminha na parede */
    '<g transform="translate(146 42)" opacity=".92">'+path("M0 8h56v16H26l-6 26H4l6-28H0z","#ff6b8b")+circle(64,14,4,"#ffd166")+circle(73,9,3,"#ffd166")+circle(73,22,2.5,"#ffd166")+'</g>';},
  onibus:function(){var s=rect(0,0,360,240,"#e9b949")+rect(0,190,360,50,"#5a4630");
    for(var i=0;i<4;i++) s+=rect(14+i*86,28,74,78,"#a9d8ef",12);
    return s+rect(60,142,240,56,"#3d5a80",16)+rect(0,12,360,10,"#c9952f");},
  sofa:function(){return rect(0,0,360,240,"#d9d2c5")+rect(0,188,360,52,"#8b7b68")+
    rect(140,30,80,34,"#2b4c9b",6)+'<text x="180" y="53" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" font-family="sans-serif">UNIP</text>'+
    rect(52,108,256,70,"#8a2f4b",20)+rect(40,158,280,40,"#a33a5a",14)+rect(30,140,34,62,"#8a2f4b",12)+rect(296,140,34,62,"#8a2f4b",12);},
  liberdade:function(){var s=rect(0,0,360,240,"#2a1430")+rect(0,192,360,48,"#3a2c3c")+path("M0 34Q180 66 360 34","none",'stroke="#222" stroke-width="2"');
    for(var i=0;i<6;i++){var x=28+i*61,y=50+(i>1&&i<4?8:0); s+=rect(x-15,y,30,34,"#d9302f",14)+rect(x-8,y-4,16,5,"#f0c060")+rect(x-8,y+33,16,5,"#f0c060");}
    return s+rect(150,112,60,8,"#d9302f")+rect(142,102,76,8,"#d9302f",3)+rect(156,118,8,74,"#d9302f")+rect(196,118,8,74,"#d9302f");},
  jacarei:function(){return rect(0,0,360,240,"#9fd4f2")+circle(304,44,24,"#ffd95a")+path("M0 150Q90 105 190 150T360 140V240H0Z","#6dae5c")+
    path("M0 196Q180 176 360 198V240H0Z","#4f9148")+rect(40,110,10,70,"#6b4a2f")+circle(45,100,30,"#3f7f3c")+rect(316,116,10,64,"#6b4a2f")+circle(321,106,26,"#3f7f3c");},
  roda:function(){var s=rect(0,0,360,240,"#8fc8ee");
    s+='<g class="spin" stroke="#fff" stroke-width="5" fill="none"><circle cx="180" cy="120" r="140"/>';
    for(var a=0;a<12;a++){var r=a*Math.PI/6; s+='<path d="M180 120L'+(180+140*Math.cos(r)).toFixed(1)+' '+(120+140*Math.sin(r)).toFixed(1)+'"/>';}
    s+='</g>';
    for(var i=0;i<12;i++) s+=rect(i*31,214-(i*37%34),28,60,"#6f8fa8",2);
    return s+rect(96,176,168,48,"#c0397a",20)+rect(96,170,168,9,"#f4f4f4",4);},
  alianca:function(){return rect(0,0,360,240,"#4a1a35")+circle(150,56,30,"none",'stroke="#15131a" stroke-width="10"')+circle(204,56,30,"none",'stroke="#15131a" stroke-width="10"')+
    circle(150,56,30,"none",'stroke="#dcb682" stroke-width="2"')+circle(204,56,30,"none",'stroke="#dcb682" stroke-width="2"')+rect(0,196,360,44,"#35122a");},
  festa:function(){var s=rect(0,0,360,240,"#3a1230")+rect(0,192,360,48,"#5a2444"),c=["#ff6b8b","#ffd166","#7ad0c0"];
    for(var i=0;i<34;i++) s+=rect((i*67)%350,(i*41)%110,7,10,c[i%3],2,'transform="rotate('+(i*29%90)+' '+((i*67)%350)+' '+((i*41)%110)+')"');
    return s+'<text x="180" y="66" text-anchor="middle" font-size="44" fill="#dcb682" font-family="Caveat,cursive">1 ano</text>';},
  casa:function(){return rect(0,0,360,240,"#b9def3")+rect(0,188,360,52,"#69a557")+rect(108,82,144,110,"#f4e2c8")+path("M94 88L180 28L266 88Z","#a3434f")+
    rect(164,136,32,56,"#6b4a2f",4)+rect(122,106,32,28,"#7cc0e8",4)+rect(206,106,32,28,"#7cc0e8",4)+heart(180,70,1.4,"#f4e2c8");},
  viagem:function(){return rect(0,0,360,240,"#ffb58a")+circle(180,120,46,"#ffe08a")+rect(0,132,360,60,"#2f86b0")+rect(0,184,360,56,"#ecd09a")+
    '<text x="66" y="52" font-size="30">✈️</text>'+rect(162,172,36,34,"#8a2f4b",7)+rect(171,162,18,12,"none",4,'stroke="#8a2f4b" stroke-width="4"');},
  bicho:function(){return rect(0,0,360,240,"#e8d3c0")+rect(0,190,360,50,"#a9805f")+rect(142,54,76,138,"#8a5a3c",6)+circle(206,124,4,"#f0c060")+
    '<image href="assets/gatinho.webp" x="142" y="132" width="42" height="76"/><image href="assets/cachorrinho.webp" x="180" y="134" width="44" height="74"/>';}
};

function scene(name, pose, say, enter){
  var sit = pose==="sentados", hug = pose==="abraco";
  var far = name==="pc"||name==="bicho";
  var y = sit?186:(name==="roda"?206:214), gap = hug?27:(far?112:(sit?48:42));
  var arms = hug?"abraco":(!far&&!sit?"maos":"solto");
  var out='<svg viewBox="0 0 360 240" role="img" aria-label="Savio e Nathy em cena">'+SCENES[name]();
  [["savio",-1,""],["nathy",1," late"]].forEach(function(p){
    out+='<g transform="translate('+(180+p[1]*gap)+' '+y+') scale(1.06)"><g class="'+(enter?(p[1]<0?'enterL':'enterR'):'')+'"><g class="bob'+p[2]+'">'+
      doll(p[0],{sit:sit,pose:arms,inner:-p[1],wave:p[0]==="nathy"&&!hug})+'</g></g></g>';
  });
  if(say){
    [["savio",92],["nathy",268]].forEach(function(p){
      var t=say[p[0]]; if(!t) return;
      var w=Math.min(168,t.length*7.4+20), x=p[1]-w/2, top=p[0]==="savio"?8:38;
      out+=rect(x,top,w,26,"#fff",13)+'<text x="'+p[1]+'" y="'+(top+17)+'" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3a1220" font-family="Manrope,sans-serif">'+t+'</text>';
    });
  }
  if(hug) for(var i=0;i<4;i++) out+='<g class="fly" style="animation-delay:-'+(i*.6)+'s">'+heart(150+i*20,110,1.1,"#ff6b8b")+'</g>';
  return out+'</svg>';
}
