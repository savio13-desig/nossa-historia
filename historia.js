/* =====================================================================
   NOSSA HISTÓRIA — textos, cenas e perguntas. Edite só este arquivo.
   scene: pc | onibus | sofa | liberdade | jacarei | roda | alianca | festa | casa | viagem | bicho
   pose : lado | sentados | abraco
   Cada opção: [texto, {pontos}]   Pontos: carinho, risada, aventura, grana
   ===================================================================== */
var CHAPTERS = [
  { tag:"o começo", title:"O spray de arminha", scene:"pc", pose:"lado",
    story:"Uma partida de Valorant, um spray aleatório na parede... Parecia só mais um jogo. Não era.",
    say:{savio:"olha esse spray kkk", nathy:"quem é esse doido?"},
    q:"Quem puxou assunto primeiro?",
    opts:[["O Savio",{carinho:2}],["A Nathy",{carinho:2}],["O spray puxou sozinho",{risada:3}]] },

  { tag:"primeiro encontro", title:"O ônibus do RG", scene:"onibus", pose:"sentados",
    story:"O primeiro encontro de verdade: nós dois num ônibus, indo tirar o RG. Romantismo raiz.",
    say:{savio:"que date chique", nathy:"leva a certidão!"},
    q:"Quem estava mais nervoso no ônibus?",
    opts:[["O Savio",{risada:2}],["A Nathy",{risada:2}],["Os dois fingindo que não",{carinho:3}]] },

  { tag:"o sofá da Unip", title:"Quando ficou sério", scene:"sofa", pose:"sentados",
    story:"Sentamos num sofá da Unip pra conversar. Quando vimos, a gente só falava do futuro, sempre no mesmo plano.",
    say:{savio:"e se a gente...", nathy:"eu topo"},
    q:"Qual plano é o mais importante?",
    opts:[["Nossa casa",{grana:2,carinho:1}],["Viajar muito",{aventura:3}],["Ficar juntos, o resto a gente vê",{carinho:3}]] },

  { tag:"os passeios", title:"A ida à Liberdade", scene:"liberdade", pose:"lado",
    story:"Lanternas vermelhas, rua cheia e a gente andando por lá.",
    say:{savio:"tô com fome", nathy:"de novo?"},
    q:"Na Liberdade, o que não pode faltar?",
    opts:[["Lámen",{aventura:2}],["Docinho",{carinho:2}],["Comer de tudo até passar mal",{risada:3,grana:-2}]] },

  { tag:"os passeios", title:"O passeio em Jacareí", scene:"jacarei", pose:"lado",
    story:"Mais um dia daqueles que foi top, e o que deixou especial foi a companhia.",
    say:{savio:"foi top", nathy:"foi muito top"},
    q:"Qual é o melhor de um passeio nosso?",
    opts:[["A conversa",{carinho:3}],["As palhaçadas",{risada:3}],["Descobrir lugar novo",{aventura:3}]] },

  { tag:"lá no alto", title:"A roda-gigante", scene:"roda", pose:"abraco", photo:"fotos/1.webp",
    story:"Camisetas combinando, São Paulo lá embaixo e a gente lá em cima.",
    say:{savio:"não balança não", nathy:"sorri pra foto!"},
    q:"Lá em cima, quem ficou com mais medo?",
    opts:[["O Savio",{risada:2}],["A Nathy",{risada:2}],["Ninguém, somos corajosos",{aventura:3}]] },

  { tag:"as alianças", title:"Duas mãos", scene:"alianca", pose:"abraco", photo:"fotos/5.webp",
    story:"Duas alianças pretas, iguais. Pequenas, mas dizem muita coisa.",
    say:{savio:"é você", nathy:"é você também"},
    q:"O que essa aliança quer dizer?",
    opts:[["Pra sempre",{carinho:4}],["Agora aguenta",{risada:3}],["Somos um time",{carinho:2,aventura:1}]] },

  { tag:"18/11/2026", title:"Um ano de nós", scene:"festa", pose:"abraco", photo:"fotos/2.webp",
    story:"Um ano de amor, risada, bagunça e muita paciência.",
    say:{savio:"feliz 1 ano", nathy:"te aturo mais 100"},
    q:"Quem atura mais quem?",
    opts:[["Nathy atura o Savio",{risada:2}],["Savio atura a Nathy",{risada:3}],["Empate técnico",{carinho:3}]] },

  { tag:"o futuro", title:"A nossa casa", scene:"casa", pose:"lado", future:true,
    story:"Agora o jogo sai do passado. Chegou a hora de escolher o nosso cantinho.",
    q:"Como é a nossa casa?",
    opts:[["Apê aconchegante",{carinho:2,grana:1}],["Casa com quintal",{aventura:1,grana:-2,carinho:2}],["Quarto gamer pra dois",{risada:3,grana:-1}]] },

  { tag:"o futuro", title:"A próxima viagem", scene:"viagem", pose:"lado", future:true,
    story:"Malas prontas. Falta decidir para onde.",
    q:"Para onde a gente vai?",
    opts:[["Praia",{carinho:2}],["Serra, frio e chocolate",{carinho:3}],["Japão",{aventura:4,grana:-3}]] },

  { tag:"o futuro", title:"Mais um na família", scene:"bicho", pose:"lado", future:true,
    story:"Tem alguém arranhando a porta.",
    q:"Quem vai morar com a gente?",
    opts:[["Um gatinho",{carinho:3}],["Um cachorrinho",{aventura:3}],["Os dois, e seja o que Deus quiser",{risada:3,grana:-2}]] }
];

var FINAL_LETTER = [
  "Nathy, a nossa história começou com um spray de arminha, e eu ainda me pego sorrindo quando lembro.",
  "Obrigado por cada abraço, por cada \"calma, amor\" e por me aturar com tanto carinho.",
  "As próximas fases a gente joga juntos. Te amo muito."
];
