/* Bonequinhos e cenários desenhados em SVG (arte própria). Palco: 360 x 240. */
var LOOK = {
  savio:{skin:"#c98d66", hair:"#2a1710", shirt:"#1d1b22", pants:"#2d3550"},
  nathy:{skin:"#a8704c", hair:"#1a0e0b", shirt:"#f1e6da", pants:"#3b4a6b"}
};

function circle(x,y,r,f,extra){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(extra||'')+'/>';}
function rect(x,y,w,h,f,r,extra){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+f+'" '+(extra||'')+'/>';}
function path(d,f,extra){return '<path d="'+d+'" fill="'+f+'" '+(extra||'')+'/>';}
function heart(x,y,s,f){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 6C-12-3-6-12 0-5C6-12 12-3 0 6Z" fill="'+f+'"/>';}

/* origem do boneco = pés (0,0) */
function doll(who, sit, hug){
  var L=LOOK[who], n=who==="nathy", s="";
  if(n){ /* cabelo longo cacheado, atrás */
    for(var i=0;i<6;i++){ s+=circle(-24,-84+i*11,9,L.hair)+circle(24,-84+i*11,9,L.hair)+circle(-15,-80+i*11,8,L.hair)+circle(15,-80+i*11,8,L.hair); }
  }
  s+= sit ? rect(-16,-22,13,12,L.pants,5)+rect(3,-22,13,12,L.pants,5)+rect(-15,-14,11,16,L.pants,4)+rect(4,-14,11,16,L.pants,4)
          : rect(-14,-26,12,26,L.pants,5)+rect(2,-26,12,26,L.pants,5);
  s+=rect(-16,sit?0:-4,15,7,"#111",3)+rect(1,sit?0:-4,15,7,"#111",3);
  var w=n?36:44;
  s+=rect(-w/2,-58,w,38,L.shirt,13);
  if(!n) s+=heart(10,-42,.8,"#d8364f");
  /* braços */
  var side = who==="savio"?1:-1;
  s+=rect(-w/2-7,-54,9,28,L.skin,4.5,'transform="rotate(12 '+(-w/2)+' -52)"')+rect(w/2-2,-54,9,28,L.skin,4.5,'transform="rotate(-12 '+(w/2)+' -52)"');
  if(hug) s+=rect(side>0?8:-44,-50,36,9,L.skin,4.5);
  /* cabeça */
  s+=circle(0,-78,23,L.skin);
  if(n){
    for(var k=-3;k<=3;k++) s+=circle(k*7.4,-97+Math.abs(k)*2.6,8,L.hair);
    s+=circle(-22,-84,8,L.hair)+circle(22,-84,8,L.hair);
  }else{
    for(var j=-3;j<=3;j++) s+=circle(j*7,-97+Math.abs(j)*2.2,7,L.hair);
    s+=path("M-22-76C-21-52 21-52 22-76C14-70 9-70 0-70C-9-70-14-70-22-76Z",L.hair);
    s+=path("M-9-68Q0-73 9-68Q0-66-9-68Z",L.hair);
    s+=path("M-17-54Q0-40 17-54","none",'stroke="#555" stroke-width="5" stroke-linecap="round"');
  }
  s+='<g class="blink">'+circle(-8,-79,2.8,"#1a0d08")+circle(8,-79,2.8,"#1a0d08")+'</g>';
  s+=path("M-6-66Q0-"+(n?60:63)+" 6-66","none",'stroke="#fff" stroke-width="2.6" stroke-linecap="round"');
  s+=circle(-14,-71,3.5,"#e46a6a",'opacity=".45"')+circle(14,-71,3.5,"#e46a6a",'opacity=".45"');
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

function scene(name, pose, say){
  var sit = pose==="sentados", hug = pose==="abraco";
  var y = sit?186:(name==="roda"?208:216), gap = hug?22:(name==="bicho"||name==="pc"?112:(sit?48:52));
  var out='<svg viewBox="0 0 360 240" role="img" aria-label="Savio e Nathy em cena">'+SCENES[name]();
  [["savio",-1,""],["nathy",1," late"]].forEach(function(p){
    out+='<g transform="translate('+(180+p[1]*gap)+' '+y+')"><g class="bob'+p[2]+'">'+doll(p[0],sit,hug)+'</g></g>';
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
