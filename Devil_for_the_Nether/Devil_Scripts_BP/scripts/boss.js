// ===== Diabo do Nether: fases, ataques, apresentação e morte =====
import { world, system } from "@minecraft/server";

const BOSS = "devil:diabo_nether";
const DIMS = ["overworld", "nether", "the_end"];
const state = new Map(); // id -> { phase, t: { fire, slam, beam, tp, fly }, flyUntil }

// ---------- utilidades ----------
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
const norm = (v) => { const l = Math.hypot(v.x, v.y, v.z) || 1; return { x: v.x / l, y: v.y / l, z: v.z / l }; };
const safe = (fn) => { try { return fn(); } catch (e) { return undefined; } };
const fx = (dim, id, loc) => safe(() => dim.spawnParticle(id, loc));
const snd = (dim, id, loc, vol = 1, pitch = 1) => safe(() => dim.playSound(id, loc, { volume: vol, pitch }));

// applyKnockback mudou de assinatura entre versões da API; tenta as duas
function knock(ent, dx, dz, h, v) {
  try { ent.applyKnockback({ x: dx * h, z: dz * h }, v); }
  catch { safe(() => ent.applyKnockback(dx, dz, h, v)); }
}
function hurt(target, amount, boss) {
  safe(() => target.applyDamage(amount, { cause: "entityAttack", damagingEntity: boss }));
}
function nearbyPlayers(boss, r = 64) {
  return boss.dimension.getPlayers({ location: boss.location, maxDistance: r });
}
function titleAll(boss, title, sub) {
  for (const p of nearbyPlayers(boss)) {
    safe(() => p.onScreenDisplay.setTitle(title, { subtitle: sub, fadeInDuration: 8, stayDuration: 50, fadeOutDuration: 16 }));
  }
}

// ---------- ATAQUE 1: Bola de Fogo Infernal ----------
function fireball(boss, target, fast = false) {
  const from = { x: boss.location.x, y: boss.location.y + 2.6, z: boss.location.z };
  const to = { x: target.location.x, y: target.location.y + 1, z: target.location.z };
  const dir = norm({ x: to.x - from.x, y: to.y - from.y, z: to.z - from.z });
  const start = { x: from.x + dir.x * 2, y: from.y + dir.y * 2, z: from.z + dir.z * 2 };
  const fb = safe(() => boss.dimension.spawnEntity("minecraft:fireball", start));
  if (!fb) return;
  const speed = fast ? 1.6 : 1.1;
  const vel = { x: dir.x * speed, y: dir.y * speed, z: dir.z * speed };
  const proj = safe(() => fb.getComponent("minecraft:projectile"));
  if (proj) safe(() => { proj.owner = boss; proj.shoot(vel); });
  else safe(() => fb.applyImpulse(vel));
  snd(boss.dimension, "mob.ghast.fireball", boss.location, 2, 0.8);
  fx(boss.dimension, "minecraft:basic_flame_particle", start);
}

// ---------- ATAQUE 2: Impacto Demoníaco (pancada no chão em área) ----------
function slam(boss, radius = 9, damage = 16) {
  const dim = boss.dimension, c = boss.location;
  snd(dim, "random.explode", c, 2, 0.6);
  for (let a = 0; a < 360; a += 20) {
    for (const r of [2, 4, 6, 8]) {
      const rad = a * Math.PI / 180;
      fx(dim, "minecraft:basic_flame_particle", { x: c.x + Math.cos(rad) * r, y: c.y + 0.2, z: c.z + Math.sin(rad) * r });
    }
  }
  fx(dim, "minecraft:large_explosion", { x: c.x, y: c.y + 0.5, z: c.z });
  for (const e of dim.getEntities({ location: c, maxDistance: radius })) {
    if (e.id === boss.id || e.typeId === BOSS) continue;
    const dx = e.location.x - c.x, dz = e.location.z - c.z, l = Math.hypot(dx, dz) || 1;
    hurt(e, damage, boss);
    knock(e, dx / l, dz / l, 2.2, 0.9);
  }
}

// ---------- ATAQUE 3: Raio do Abismo (feixe em linha) ----------
function beam(boss, target, damage = 14, range = 30) {
  const dim = boss.dimension;
  const from = { x: boss.location.x, y: boss.location.y + 2.8, z: boss.location.z };
  const to = { x: target.location.x, y: target.location.y + 1, z: target.location.z };
  const dir = norm({ x: to.x - from.x, y: to.y - from.y, z: to.z - from.z });
  snd(dim, "mob.wither.shoot", boss.location, 2, 0.6);
  const hit = new Set();
  for (let i = 1; i <= range; i++) {
    const p = { x: from.x + dir.x * i, y: from.y + dir.y * i, z: from.z + dir.z * i };
    fx(dim, "minecraft:basic_flame_particle", p);
    fx(dim, "minecraft:lava_particle", p);
    for (const e of dim.getEntities({ location: p, maxDistance: 1.6 })) {
      if (e.typeId === BOSS || hit.has(e.id)) continue;
      hit.add(e.id);
      hurt(e, damage, boss);
      safe(() => e.addEffect("wither", 60, { amplifier: 1 }));
    }
  }
}

// ---------- ATAQUE 4: Teleporte (aparece atrás do alvo) ----------
function teleport(boss, target) {
  const dim = boss.dimension, t = target.location;
  const v = safe(() => target.getViewDirection()) || { x: 0, z: 1 };
  const n = norm({ x: v.x, y: 0, z: v.z });
  const dest = { x: t.x - n.x * 3.5, y: t.y, z: t.z - n.z * 3.5 };
  fx(dim, "minecraft:large_explosion", boss.location);
  snd(dim, "mob.endermen.portal", boss.location, 2, 0.7);
  safe(() => boss.teleport(dest, { dimension: dim, checkForBlocks: true, facingLocation: t }));
  fx(dim, "minecraft:large_explosion", dest);
  snd(dim, "mob.endermen.portal", dest, 2, 0.7);
}

// ---------- ATAQUE 5: Voo (levita e bombardeia) ----------
function fly(boss, ticks = 100) {
  safe(() => boss.addEffect("levitation", 50, { amplifier: 2, showParticles: false }));
  safe(() => boss.addEffect("slow_falling", ticks + 80, { amplifier: 0, showParticles: false }));
  snd(boss.dimension, "mob.enderdragon.flap", boss.location, 3, 0.7);
}

// ---------- apresentação (cutscene simples) ----------
world.afterEvents.entitySpawn.subscribe((ev) => {
  const boss = ev.entity;
  if (boss.typeId !== BOSS) return;
  safe(() => boss.addEffect("resistance", 120, { amplifier: 4, showParticles: false }));   // intocável durante o rugido
  safe(() => boss.addEffect("slowness", 100, { amplifier: 5, showParticles: false }));
  system.runTimeout(() => {
    if (!safe(() => boss.isValid)) return;
    snd(boss.dimension, "mob.wither.spawn", boss.location, 4, 0.6);
    snd(boss.dimension, "mob.enderdragon.growl", boss.location, 4, 0.5);
    fx(boss.dimension, "minecraft:large_explosion", boss.location);
    titleAll(boss, "§4Diabo do Nether", "§cAs Terras da Ruína tremem...");
  }, 10);
});

// ---------- morte ----------
world.afterEvents.entityDie.subscribe((ev) => {
  const e = ev.deadEntity;
  if (e.typeId !== BOSS) return;
  state.delete(e.id);
  snd(e.dimension, "mob.wither.death", e.location, 4, 0.7);
  for (const p of e.dimension.getPlayers({ location: e.location, maxDistance: 64 })) {
    safe(() => p.onScreenDisplay.setTitle("§6O Diabo caiu", { subtitle: "§eA ruína chegou ao fim...", fadeInDuration: 8, stayDuration: 70, fadeOutDuration: 20 }));
  }
});

// ---------- cérebro: fases e ataques (a cada 5 ticks) ----------
system.runInterval(() => {
  const now = system.currentTick;
  for (const dn of DIMS) {
    const dim = safe(() => world.getDimension(dn));
    if (!dim) continue;
    for (const boss of dim.getEntities({ type: BOSS })) {
      const hp = boss.getComponent("minecraft:health");
      if (!hp) continue;
      const ratio = hp.currentValue / hp.effectiveMax;
      const phase = ratio > 0.66 ? 1 : ratio > 0.33 ? 2 : 3;
      let s = state.get(boss.id);
      if (!s) { s = { phase: 1, t: { fire: now + 60, slam: now + 100, beam: now + 120, tp: now + 160, fly: now + 300 }, flyUntil: 0 }; state.set(boss.id, s); }

      // transformação de fase
      if (phase > s.phase) {
        s.phase = phase;
        safe(() => boss.triggerEvent(phase === 2 ? "devil:fase_2" : "devil:fase_3"));
        snd(dim, "mob.enderdragon.growl", boss.location, 4, phase === 2 ? 0.7 : 0.5);
        fx(dim, "minecraft:large_explosion", { x: boss.location.x, y: boss.location.y + 1.5, z: boss.location.z });
        titleAll(boss, phase === 2 ? "§6Fase II" : "§4Fase III", phase === 2 ? "§eO Diabo se enfurece" : "§cA forma final desperta");
        slam(boss, 7, 8);
      }

      const target = dim.getPlayers({ location: boss.location, maxDistance: 40, closest: 1 })[0];
      if (!target) continue;
      const d = dist(boss.location, target.location);
      const flying = now < s.flyUntil;

      // Bola de Fogo: todas as fases (mais rápida em voo/fase 3)
      const fireEvery = flying ? 25 : s.phase === 3 ? 45 : 70;
      if (now >= s.t.fire && d > 5) { fireball(boss, target, s.phase === 3); s.t.fire = now + fireEvery; }

      if (s.phase >= 2) {
        if (now >= s.t.slam && d < 8 && !flying) { slam(boss, 9, s.phase === 3 ? 20 : 16); s.t.slam = now + (s.phase === 3 ? 90 : 130); }
        if (now >= s.t.tp && d > 10 && !flying) { teleport(boss, target); s.t.tp = now + (s.phase === 3 ? 140 : 200); }
      }
      if (s.phase === 3) {
        if (now >= s.t.beam) { beam(boss, target, 16, 32); s.t.beam = now + 110; }
        if (now >= s.t.fly && !flying) { fly(boss, 100); s.flyUntil = now + 100; s.t.fly = now + 320; }
      }
    }
  }
}, 5);
