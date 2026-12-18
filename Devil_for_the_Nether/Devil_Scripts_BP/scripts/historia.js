// ===== História do Devil for the Nether (RASCUNHO) =====
// Os diálogos abaixo são um rascunho escrito pelo assistente: o texto original ainda não foi enviado.
// Edite apenas o objeto TEXTOS para trocar as falas.
import { world, system, ItemStack } from "@minecraft/server";

const TEXTOS = {
  tituloInicio: "A Aldeia Esquecida",
  pergaminho: [
    "§6Carta do pai§r: \"Filho, se você lê isto, eu não voltei.\"",
    "\"Os portões do Nether se abriram depois do eclipse. Algo vive nas Terras da Ruína.\"",
    "\"Procure o guerreiro sobrevivente. Ele guarda o mapa do castelo.\"",
  ],
  guerreiro: [
    "§c[Guerreiro]§r Você tem os olhos do seu pai...",
    "§c[Guerreiro]§r Ele enfrentou o Diabo do Nether e não voltou. Eu escapei por pouco.",
    "§c[Guerreiro]§r Leve este mapa. Use-o para abrir o portal. Que o fogo não te alcance.",
  ],
  guerreiroDepois: ["§c[Guerreiro]§r O mapa mostra o caminho. Use-o perto do portal que você quer abrir."],
  aldeao: [
    "§e[Aldeão]§r Ouvimos rugidos vindo do portal... estamos com medo.",
    "§e[Aldeão]§r Dizem que há um castelo no meio da ruína, e um demônio no trono.",
    "§e[Aldeão]§r Por favor, traga o seu pai de volta... ou o que restou dele.",
  ],
  portalAberto: "§6O portal se acende. O ar queima.",
  castelo: "§cAs Terras da Ruína... o Castelo do Diabo se ergue à frente.",
  arena: "§4Você pisa na arena. Não há volta.",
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
    try { ev.player.onScreenDisplay.setTitle(TEXTOS.tituloInicio); } catch {}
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
    world.setDynamicProperty("devil_boss_ok", false); world.setDynamicProperty("devil_castelo_ok", false);
    if (src) src.sendMessage("§7História reiniciada (castelo e chefe poderão ser gerados de novo).");
  }
});

world.beforeEvents.playerInteractWithEntity.subscribe((ev) => {
  const t = ev.target, p = ev.player;
  if (t.hasTag(TAG_GUERREIRO)) {
    ev.cancel = true;
    system.run(() => {
      if (!prop(p, "devil_tem_mapa", false)) {
        p.setDynamicProperty("devil_tem_mapa", true); falar(p, TEXTOS.guerreiro);
        system.runTimeout(() => dar(p, "devil:mapa_do_castelo"), 150);
      } else falar(p, TEXTOS.guerreiroDepois);
    });
  } else if (t.hasTag(TAG_ALDEAO)) {
    ev.cancel = true; system.run(() => falar(p, TEXTOS.aldeao));
  }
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
    p.sendMessage(TEXTOS.castelo);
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
        p.sendMessage(TEXTOS.arena);
        try { nether().spawnEntity("devil:diabo_nether", { x: ARENA_CENTRO.x, y: ARENA_CENTRO.y, z: ARENA_CENTRO.z }); } catch (e) { p.sendMessage("§cFalha ao invocar o chefe: " + e); }
      }
    }
  }
}, 20);
