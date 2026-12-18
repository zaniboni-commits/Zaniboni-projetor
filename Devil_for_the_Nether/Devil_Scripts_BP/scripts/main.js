import { world, system, EquipmentSlot } from "@minecraft/server";
import "./boss.js";
import "./historia.js";
import "./musica.js";

// ===== Escudo Infernal =====
// Bloqueio: segurando o escudo (mão principal ou secundária) e agachado (sneak),
// o jogador recebe Resistência IV (-80% de dano). Cada golpe bloqueado gasta 1 de durabilidade.
const SHIELD = "devil:escudo_infernal";
const SLOTS = [EquipmentSlot.Offhand, EquipmentSlot.Mainhand];

function shieldSlot(player) {
  const eq = player.getComponent("minecraft:equippable");
  if (!eq) return undefined;
  for (const s of SLOTS) {
    const slot = eq.getEquipmentSlot(s);
    if (slot.hasItem() && slot.typeId === SHIELD) return slot;
  }
  return undefined;
}

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    if (player.isSneaking && shieldSlot(player)) {
      player.addEffect("resistance", 6, { amplifier: 3, showParticles: false });
    }
  }
}, 2);

world.afterEvents.entityHurt.subscribe((ev) => {
  const player = ev.hurtEntity;
  if (player.typeId !== "minecraft:player" || !player.isSneaking) return;
  const slot = shieldSlot(player);
  if (!slot) return;
  const item = slot.getItem();
  const dur = item.getComponent("minecraft:durability");
  if (!dur) return;
  dur.damage = Math.min(dur.damage + 1, dur.maxDurability);
  if (dur.damage >= dur.maxDurability) {
    slot.setItem(undefined);
    player.playSound("random.break");
  } else {
    slot.setItem(item);
    player.playSound("item.shield.block");
  }
});
