// ===== História do Devil for the Nether (RASCUNHO) =====
// Os diálogos abaixo são um rascunho escrito pelo assistente: o texto original ainda não foi enviado.
// Edite apenas o objeto TEXTOS para trocar as falas.
import { world, system, ItemStack } from "@minecraft/server";

const TEXTOS = {
  tituloInicio: "A Aldeia Esquecida",
  subtituloInicio: "Seu pai não voltou do Nether",
  // Carta deixada pelo pai (lida com o item Carta do Pai)
  pergaminho: [
    "§6Carta de Aldric, o ferreiro§r",
    "\"Meu filho, se você lê isto, é porque eu não voltei.\"",
    "\"Na noite do eclipse, um portal se abriu nas ruínas além da aldeia. De lá veio um rugido que fez as vacas fugirem e os homens calarem.\"",
    "\"Os aldeões dizem que um demônio chamado o Diabo do Nether tomou as Terras da Ruína e quer o fogo de todos os mundos.\"",
    "\"Eu forjei uma lâmina com o Núcleo Infernal e fui atrás dele com Kaelen, o guerreiro.\"",
    "\"Procure Kaelen. Ele sabe o que aconteceu. Perdoe-me por ter ido sem me despedir.\"",
  ],
  // Kaelen, o guerreiro sobrevivente (primeira conversa: entrega o mapa)
  guerreiro: [
    "§c[Kaelen]§r Esses olhos... Você é o filho de Aldric. Eu sabia que você viria.",
    "§c[Kaelen]§r Seu pai e eu atravessamos o portal. As Terras da Ruína são um deserto de cinza e lava, cheio de criaturas vulcânicas.",
    "§c[Kaelen]§r No fim da estrada há um castelo negro. No trono, o Diabo. Ele nos esperava.",
    "§c[Kaelen]§r Seu pai me empurrou de volta pelo portal e ficou para trás. Eu ouvi o grito dele... depois, o silêncio.",
    "§c[Kaelen]§r Eu não sei se ele vive. Só sei que o Diabo guarda o que roubou lá dentro.",
    "§c[Kaelen]§r Leve este mapa. Use-o perto do ponto onde quer abrir o portal. Ele vai se acender com o fogo do mapa.",
    "§c[Kaelen]§r Mate as criaturas vulcânicas, junte Fragmentos Vulcânicos e Núcleos Infernais, e forje armas e armadura. Boa sorte, filho de Aldric.",
  ],
  guerreiroDepois: [
    "§c[Kaelen]§r Forje armas e armadura com o Núcleo Infernal antes de atravessar. O Diabo muda de forma quando fica ferido.",
    "§c[Kaelen]§r Quando ele voar, fique perto do chão. Quando ele erguer o punho, afaste-se: o impacto queima tudo em volta.",
    "§c[Kaelen]§r O escudo de Núcleo Infernal segura o raio dele, mas só se você estiver agachado.",
  ],
  guerreiroFinal: [
    "§c[Kaelen]§r Você conseguiu... O Diabo caiu. A aldeia vai poder respirar de novo.",
    "§c[Kaelen]§r Seu pai ficaria orgulhoso. Foi ele quem acendeu a primeira chama contra aquele demônio.",
    "§c[Kaelen]§r A espada dele ainda está na forja. Cuide dela.",
  ],
  // Aldeões (antes do mapa, depois do mapa e depois do chefe); uma fala por conversa, em rodízio
  aldeaoAntes: [
    "§e[Aldeão]§r Ouvimos rugidos vindos das ruínas toda noite. Ninguém dorme direito.",
    "§e[Aldeã]§r Aldric era o melhor ferreiro que já tivemos. Agora a forja está fria.",
    "§e[Aldeão]§r O guerreiro Kaelen voltou queimado e sem falar. Ele está na casa do outro lado da praça.",
    "§e[Aldeã]§r As crianças dizem que as estrelas ficaram vermelhas depois do eclipse.",
  ],
  aldeaoMapa: [
    "§e[Aldeão]§r Então vai mesmo atravessar o portal? Que a luz do poço te acompanhe.",
    "§e[Aldeã]§r Se encontrar Aldric, diga que a aldeia ainda reza por ele.",
    "§e[Aldeão]§r Dizem que o Diabo não pode ser derrotado... mas ninguém tentou com Núcleo Infernal.",
  ],
  aldeaoFinal: [
    "§e[Aldeão]§r O céu voltou ao normal! É você, não é? O herói das ruínas!",
    "§e[Aldeã]§r Vamos reabrir a forja de Aldric em sua honra.",
    "§e[Aldeão]§r Nunca mais teremos medo do portal.",
  ],
  portalAberto: "§6O mapa queima em suas mãos e o portal se acende. O ar queima.",
  castelo: [
    "§7As Terras da Ruína...",
    "§cO chão é blackstone fumegante e o céu é um teto de lava e fumaça.",
    "§cÀ frente, o Castelo do Diabo se ergue sobre o fosso de lava. A arena fica atrás dele, a leste.",
  ],
  arena: "§4Você pisa na arena. Um calor insuportável sobe do chão.",
  // Falas do Diabo durante a luta
  diaboIntro: "§4[Diabo do Nether]§r Outro Aldric... O sangue dele ainda queima em minhas mãos.",
  diaboFase2: "§4[Diabo do Nether]§r Você me fere... Então verá o que é o inferno de verdade!",
  diaboFase3: "§4[Diabo do Nether]§r EU SOU O FOGO! QUEIME COM ELE!",
  // Desfecho
  epilogo: [
    "§6O Diabo cai de joelhos e o castelo estremece.",
    "§4[Diabo do Nether]§r Aldric... não foi o primeiro... nem... será o último...",
    "§7Entre as cinzas do trono, você encontra o medalhão de seu pai.",
    "§aDentro dele: \"Estou orgulhoso de você, meu filho. O fogo agora é seu.\"",
    "§6O portal da ruína se aquieta. A aldeia está a salvo. §e(Fim da história)",
  ],
  tituloFim: "A Ruína Silenciou",
};
// Locais no Nether
const CASTELO = { x: 2000, y: 60, z: 2000 };      // canto da estrutura (45x40x45)
const ARENA = { x: 2060, y: 60, z: 2000 };        // canto da estrutura (57x18x57)
const ARENA_CENTRO = { x: 2088, y: 63, z: 2028 };
const CHEGADA = { x: 2022.5, y: 65, z: 1995.5 };  // em frente à ponte do castelo
const TAG_GUERREIRO = "devil_guerreiro";
const TAG_ALDEAO = "devil_aldeao";

const prop = (o, k, d) => { try { const v = o.getDynamicProperty(k); return v === undefined ? d : v; } catch { return d; } };
const nether = () => world.getDimension("minecraft:the_nether");
const falar = (p, linhas) => linhas.forEach((l, i) => system.runTimeout(() => p.sendMessage(l), i * 50));

function dar(player, id) {
  try { player.getComponent("minecraft:inventory").container.addItem(new ItemStack(id, 1)); } catch {}
}

// ===== Aldeia medieval (49x16x49): praça com poço, 6 casas; a casa do lado leste é a do guerreiro =====
const DIST_ALDEIA = 1200;   // distância (em blocos, para o leste) entre o início e a aldeia
function criarAldeia(p) {
  const d = p.dimension;
  const cx = Math.floor(p.location.x) + DIST_ALDEIA, cz = Math.floor(p.location.z) - 24;
  p.sendMessage(`§7Procure a aldeia a cerca de ${DIST_ALDEIA} blocos a leste daqui (coordenada X ${cx + 24}).`);
  d.runCommand(`tickingarea add ${cx - 2} 0 ${cz - 2} ${cx + 52} 100 ${cz + 52} devil_aldeia true`);
  system.runTimeout(() => {
    // altura do chão no centro da aldeia (a região está carregada pela área de carregamento)
    let topo;
    try { topo = d.getTopmostBlock({ x: cx + 24, z: cz + 24 }); } catch {}
    const ty = topo ? topo.location.y : Math.floor(p.location.y) - 1;
    const cy = ty - 3;   // a grama da estrutura fica em cy+3
    d.runCommand(`structure load devil:aldeia_medieval ${cx} ${cy} ${cz}`);
    world.setDynamicProperty("devil_aldeia", JSON.stringify({ x: cx, y: cy, z: cz, dim: d.id }));
    system.runTimeout(() => {
      const g = cy + 4;
      const npc = (nome, tag, x, z) => {
        try { const e = d.spawnEntity("minecraft:villager_v2", { x: cx + x, y: g, z: cz + z }); e.nameTag = nome; e.addTag(tag); } catch {}
      };
      npc("Guerreiro Sobrevivente", TAG_GUERREIRO, 42.5, 23.5);
      npc("Aldeão Assustado", TAG_ALDEAO, 28.5, 24.5);
      npc("Aldeã Assustada", TAG_ALDEAO, 20.5, 30.5);
      npc("Aldeão Assustado", TAG_ALDEAO, 24.5, 17.5);
      system.runTimeout(() => { try { d.runCommand("tickingarea remove devil_aldeia"); } catch {} }, 100);
    }, 40);
  }, 80);
}

// Primeira vez no mundo: carta do pai
world.afterEvents.playerSpawn.subscribe((ev) => {
  if (!ev.initialSpawn || prop(ev.player, "devil_inicio", false)) return;
  ev.player.setDynamicProperty("devil_inicio", true);
  dar(ev.player, "devil:pergaminho_inicio");
  system.runTimeout(() => {
    try { ev.player.onScreenDisplay.setTitle(TEXTOS.tituloInicio, { subtitle: TEXTOS.subtituloInicio, fadeInDuration: 10, stayDuration: 80, fadeOutDuration: 20 }); } catch {}
    ev.player.sendMessage("§7Você recebeu a carta do seu pai. Use-a (botão de usar) para lê-la.");
  }, 40);
  system.runTimeout(() => { if (world.getDynamicProperty("devil_aldeia") === undefined) criarAldeia(ev.player); }, 200);
});

// Uso dos itens da história
world.afterEvents.itemUse.subscribe((ev) => {
  const p = ev.source, id = ev.itemStack?.typeId;
  if (id === "devil:pergaminho_inicio") {
    const linhas = [...TEXTOS.pergaminho];
    try { const a = JSON.parse(world.getDynamicProperty("devil_aldeia")); linhas.push(`§7(A aldeia fica perto de X ${a.x + 24}, Z ${a.z + 24}.)`); } catch {}
    falar(p, linhas);
  }
  if (id === "devil:mapa_do_castelo") {
    if (!prop(p, "devil_tem_mapa", false)) return;
    const d = p.getViewDirection(); const dx = Math.round(d.x), dz = Math.round(d.z);
    const loc = { x: Math.floor(p.location.x + (dx || 0) * 3), y: Math.floor(p.location.y), z: Math.floor(p.location.z + (dz || 1) * 3) };
    // portal em eixo X: 4 de largura, ocupa x..x+3
    p.dimension.runCommand(`structure load devil:portal_ruina ${loc.x} ${loc.y} ${loc.z}`);
    world.setDynamicProperty("devil_portal", JSON.stringify({ ...loc, dim: p.dimension.id }));
    p.sendMessage(TEXTOS.portalAberto);
  }
});

// Aldeões e guerreiro (invocados por: /scriptevent devil:guerreiro e /scriptevent devil:aldeao)
system.afterEvents.scriptEventReceive.subscribe((ev) => {
  const src = ev.sourceEntity;
  if (ev.id === "devil:guerreiro" && src) {
    const e = src.dimension.spawnEntity("minecraft:villager_v2", src.location);
    e.nameTag = "Guerreiro Sobrevivente"; e.addTag(TAG_GUERREIRO);
  } else if (ev.id === "devil:aldeao" && src) {
    const e = src.dimension.spawnEntity("minecraft:villager_v2", src.location);
    e.nameTag = "Aldeão Assustado"; e.addTag(TAG_ALDEAO);
  } else if (ev.id === "devil:castelo" && src) irParaCastelo(src);
  else if (ev.id === "devil:aldeia" && src) criarAldeia(src);
  else if (ev.id === "devil:reset") {
    world.setDynamicProperty("devil_aldeia", undefined);
    world.setDynamicProperty("devil_boss_ok", false); world.setDynamicProperty("devil_castelo_ok", false); world.setDynamicProperty("devil_boss_morto", false);
    if (src) src.sendMessage("§7História reiniciada (castelo e chefe poderão ser gerados de novo).");
  }
});

const fim = () => world.getDynamicProperty("devil_boss_morto") === true;
function proxima(p, lista) {
  const i = Number(prop(p, "devil_idx", 0)); p.setDynamicProperty("devil_idx", i + 1);
  return lista[i % lista.length];
}
world.beforeEvents.playerInteractWithEntity.subscribe((ev) => {
  const t = ev.target, p = ev.player;
  if (t.hasTag(TAG_GUERREIRO)) {
    ev.cancel = true;
    system.run(() => {
      if (fim()) return falar(p, TEXTOS.guerreiroFinal);
      if (!prop(p, "devil_tem_mapa", false)) {
        p.setDynamicProperty("devil_tem_mapa", true); falar(p, TEXTOS.guerreiro);
        system.runTimeout(() => { dar(p, "devil:mapa_do_castelo"); p.sendMessage("§7Você recebeu o Mapa do Castelo."); }, TEXTOS.guerreiro.length * 50 + 20);
      } else falar(p, TEXTOS.guerreiroDepois);
    });
  } else if (t.hasTag(TAG_ALDEAO)) {
    ev.cancel = true;
    system.run(() => {
      const lista = fim() ? TEXTOS.aldeaoFinal : prop(p, "devil_tem_mapa", false) ? TEXTOS.aldeaoMapa : TEXTOS.aldeaoAntes;
      p.sendMessage(proxima(p, lista));
    });
  }
});

// Falas do Diabo e desfecho
try {
  world.afterEvents.dataDrivenEntityTrigger?.subscribe((ev) => {
    if (ev.entity?.typeId !== "devil:diabo_nether") return;
    const msg = ev.eventId === "devil:fase_2" ? TEXTOS.diaboFase2 : ev.eventId === "devil:fase_3" ? TEXTOS.diaboFase3 : undefined;
    if (msg) for (const p of ev.entity.dimension.getPlayers({ location: ev.entity.location, maxDistance: 64 })) p.sendMessage(msg);
  });
} catch {}
world.afterEvents.entityDie.subscribe((ev) => {
  if (ev.deadEntity.typeId !== "devil:diabo_nether") return;
  world.setDynamicProperty("devil_boss_morto", true);
  const ps = ev.deadEntity.dimension.getPlayers({ location: ev.deadEntity.location, maxDistance: 64 });
  system.runTimeout(() => {
    ps.forEach((p) => { try { p.onScreenDisplay.setTitle(TEXTOS.tituloFim); } catch {} });
    TEXTOS.epilogo.forEach((l, i) => system.runTimeout(() => ps.forEach((p) => p.sendMessage(l)), 60 + i * 70));
  }, 100);
});

// Gera o castelo/arena no Nether (uma vez) e leva o jogador
function irParaCastelo(p) {
  const n = nether();
  const pronto = world.getDynamicProperty("devil_castelo_ok") === true;
  const levar = () => {
    const cx = Math.floor(CHEGADA.x), cy = Math.floor(CHEGADA.y), cz = Math.floor(CHEGADA.z);
    n.runCommand(`fill ${cx - 3} ${cy - 1} ${cz - 3} ${cx + 3} ${cy - 1} ${cz + 3} blackstone`);
    n.runCommand(`fill ${cx - 3} ${cy} ${cz - 3} ${cx + 3} ${cy + 3} ${cz + 3} air`);
    p.teleport(CHEGADA, { dimension: n });
    falar(p, TEXTOS.castelo);
  };
  if (pronto) return levar();
  p.sendMessage("§7Carregando as Terras da Ruína...");
  n.runCommand("tickingarea add 1985 40 1975 2155 120 2070 devil_ruina true");
  system.runTimeout(() => {
    n.runCommand(`structure load devil:castelo_do_diabo ${CASTELO.x} ${CASTELO.y} ${CASTELO.z}`);
    n.runCommand(`structure load devil:arena_do_diabo ${ARENA.x} ${ARENA.y} ${ARENA.z}`);
    world.setDynamicProperty("devil_castelo_ok", true);
    levar();
  }, 100);
}

// Verificações periódicas: portal e arena
system.runInterval(() => {
  const raw = world.getDynamicProperty("devil_portal");
  let portal; try { portal = raw ? JSON.parse(raw) : undefined; } catch {}
  for (const p of world.getAllPlayers()) {
    if (portal && p.dimension.id === portal.dim) {
      const dx = p.location.x - (portal.x + 2), dz = p.location.z - (portal.z + 0.5), dy = p.location.y - (portal.y + 2);
      if (Math.abs(dx) < 1.6 && Math.abs(dz) < 1.2 && Math.abs(dy) < 3) irParaCastelo(p);
    }
    if (p.dimension.id === "minecraft:the_nether" && world.getDynamicProperty("devil_boss_ok") !== true) {
      const dx = p.location.x - ARENA_CENTRO.x, dz = p.location.z - ARENA_CENTRO.z, dy = p.location.y - ARENA_CENTRO.y;
      if (Math.hypot(dx, dz) < 20 && Math.abs(dy) < 8) {
        world.setDynamicProperty("devil_boss_ok", true);
        p.sendMessage(TEXTOS.arena); system.runTimeout(() => p.sendMessage(TEXTOS.diaboIntro), 60);
        try { nether().spawnEntity("devil:diabo_nether", { x: ARENA_CENTRO.x, y: ARENA_CENTRO.y, z: ARENA_CENTRO.z }); } catch (e) { p.sendMessage("§cFalha ao invocar o chefe: " + e); }
      }
    }
  }
}, 20);
