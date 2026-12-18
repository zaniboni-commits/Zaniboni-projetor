// ===== Música do mod =====
// Faixas (Devil_RP/sounds/music): "ruina" (Terras da Ruína, ~104 s) e "diabo" (luta contra o chefe, ~80 s).
// O jogador liga/desliga com:  /scriptevent devil:musica    (ou baixa o volume "Música" nas configurações de som)
import { world, system } from "@minecraft/server";

const FAIXAS = {
  ruina: { som: "devil.musica.ruina", duracao: 104 * 20 },
  diabo: { som: "devil.musica.diabo", duracao: 80 * 20 },
};
const CASTELO = { x: 2022, z: 2022 };
const estado = new Map();   // id do jogador -> { faixa, inicio }

const desligada = (p) => { try { return p.getDynamicProperty("devil_musica_off") === true; } catch { return false; } };
const cmd = (p, c) => { try { p.runCommand(c); } catch {} };
function parar(p, faixa) { if (faixa) cmd(p, `stopsound @s ${FAIXAS[faixa].som}`); }

function desejada(p) {
  if (desligada(p)) return undefined;
  try {
    const chefe = p.dimension.getEntities({ type: "devil:diabo_nether", location: p.location, maxDistance: 70 });
    if (chefe.length > 0) return "diabo";
  } catch {}
  if (p.dimension.id === "minecraft:the_nether" && world.getDynamicProperty("devil_castelo_ok") === true) {
    if (Math.hypot(p.location.x - CASTELO.x, p.location.z - CASTELO.z) < 250) return "ruina";
  }
  return undefined;
}

system.runInterval(() => {
  const agora = system.currentTick;
  for (const p of world.getAllPlayers()) {
    const e = estado.get(p.id);
    const quer = desejada(p);
    if (!quer) { if (e) { parar(p, e.faixa); estado.delete(p.id); } continue; }
    if (!e || e.faixa !== quer) {
      if (e) parar(p, e.faixa);
      cmd(p, `playsound ${FAIXAS[quer].som} @s ~ ~ ~ 0.8 1 0`);
      estado.set(p.id, { faixa: quer, inicio: agora });
    } else if (agora - e.inicio >= FAIXAS[quer].duracao) {
      cmd(p, `playsound ${FAIXAS[quer].som} @s ~ ~ ~ 0.8 1 0`);   // repete a faixa
      e.inicio = agora;
    }
  }
}, 20);

system.afterEvents.scriptEventReceive.subscribe((ev) => {
  const p = ev.sourceEntity;
  if (ev.id !== "devil:musica" || !p || p.typeId !== "minecraft:player") return;
  const off = !desligada(p);
  p.setDynamicProperty("devil_musica_off", off);
  const e = estado.get(p.id);
  if (off && e) { parar(p, e.faixa); estado.delete(p.id); }
  p.sendMessage(off ? "§7Música do mod §cdesativada§7. Use /scriptevent devil:musica para ativar de novo." : "§7Música do mod §aativada§7.");
});

world.afterEvents.playerLeave?.subscribe((ev) => estado.delete(ev.playerId));
