// Lokaler Screenshot-Seed: Gegner HSG Nordwest mit Scouting (Nummern, Würfe, Spielzüge, Notizen, nächstes Spiel).
import { PrismaClient } from '@prisma/client';
import { randomUUID } from 'node:crypto';
const db = new PrismaClient();
let s = 4711; const rnd = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const w = (pairs) => { const t = pairs.reduce((a, p) => a + p[1], 0); let r = rnd() * t; for (const [v, x] of pairs) { if ((r -= x) <= 0) return v; } return pairs[0][0]; };
const opp = await db.opponent.findFirst({ where: { name: 'HSG Nordwest' } });
const team = await db.team.findUnique({ where: { id: opp.teamId } });
await db.opponent.update({ where: { id: opp.id }, data: { shirtColor: '#1d4ed8', notes: 'Spielen 6:0 sehr flach. Nr. 9 zieht fast immer nach links durch, Nr. 23 wirft hoch über die Abwehr. Torhüterin Nr. 1 schwach unten links.' } });
const roster = [[1,'Becker',true],[12,'Lorenz',true],[9,'Schmidt'],[23,'Wagner'],[7,'Hoffmann'],[14,'Krüger'],[5,'Meyer'],[18,'Schulz'],[3,'Fischer'],[11,'Weber']];
for (const [number, name, gk] of roster) await db.opponentPlayer.upsert({ where: { opponentId_number: { opponentId: opp.id, number } }, update: {}, create: { opponentId: opp.id, number, name, isGoalkeeper: !!gk } });
// Profile: wer wirft wie
const SHOOTERS = [
  [9, 9, [['left_back_9m',5],['middle_back_9m',2],['left_back_6m',2]], [['bottom_left',4],['top_left',2],['bottom_right',1]]],
  [23, 7, [['right_back_9m',4],['middle_back_9m',3]], [['top_right',4],['top_left',3],['middle_right',1]]],
  [7, 5, [['left_wing',6]], [['bottom_right',3],['top_right',2]]],
  [14, 4, [['middle_back_6m',6]], [['bottom_left',2],['bottom_right',2],['middle_center',1]]],
  [5, 3, [['right_wing',6]], [['bottom_left',3],['top_left',1]]],
  [18, 2, [['middle_back_9m',3],['right_back_6m',2]], [['middle_left',2],['top_center',1]]],
];
const shot = () => { const [num,, o, t] = w(SHOOTERS.map((x) => [x, x[1]])); return { num, origin: w(o), target: w(t) }; };
// Eigenes Spiel gegen sie: Gegentore/Paraden mit Nummer, Ort, Zone
const games = await db.game.findMany({ where: { opponentId: opp.id, status: 'finished' }, select: { id: true } });
for (const g of games) {
  const evs = await db.gameEvent.findMany({ where: { gameId: g.id, statType: { code: { in: ['goal_conceded','save'] } } } });
  for (const e of evs) { const x = shot(); await db.gameEvent.update({ where: { id: e.id }, data: { metadata: { ...(e.metadata ?? {}), opponentNumber: x.num, shotOrigin: x.origin, goalTarget: x.target } } }); }
}
// Spielzüge
const plays = [['Kreuzen links', 'Faust'], ['Kempa', 'Zwei Finger'], ['Sperre Kreis rechts', 'Rot'], ['Durchbruch RM', 'Eins']];
const playIds = [];
for (const [i, [name, signal]] of plays.entries()) { const id = randomUUID(); playIds.push(id); await db.opponentPlay.create({ data: { id, opponentId: opp.id, name, signal, sortOrder: i, description: name === 'Kreuzen links' ? 'RL kreuzt mit RM, Nr. 9 bricht nach links durch.' : null } }); }
// Zwei Scouting-Sitzungen bei fremden Spielen
const sessions = [['gg. TV Musterstadt', 6], ['gg. SG Rheinbach', 13]];
for (const [label, daysAgo] of sessions) {
  const id = randomUUID(); const counts = {}; const shots = [];
  const n = 38 + Math.floor(rnd() * 8);
  for (let i = 0; i < n; i++) {
    const x = shot(); const isGoal = rnd() < 0.58; const onTarget = isGoal || rnd() < 0.8;
    const playId = rnd() < 0.35 ? w([[playIds[0],5],[playIds[1],2],[playIds[2],3],[playIds[3],2]]) : null;
    if (playId) counts[playId] = (counts[playId] ?? 0) + 1;
    shots.push({ id: randomUUID(), seq: i, number: x.num, shotOrigin: x.origin, goalTarget: onTarget ? x.target : null, isGoal, onTarget, direction: 'theirs', playId });
  }
  for (let i = 0; i < 18; i++) { const isGoal = rnd() < 0.62; shots.push({ id: randomUUID(), seq: n + i, number: null, keeperNumber: 1, direction: 'against', shotOrigin: pick(['left_wing','left_back_9m','middle_back_9m','right_back_9m','middle_back_6m']), goalTarget: w([['bottom_left',5],['middle_left',2],['top_right',2],['bottom_right',2]]), isGoal, onTarget: true }); }
  await db.opponentScoutSession.create({ data: { id, opponentId: opp.id, label, scoutedOn: new Date(Date.now() - daysAgo * 864e5), numbers: roster.filter((r) => !r[2]).map((r) => r[0]), keeperNumbers: [1, 12], playCounts: counts, shots: { create: shots } } });
}
// Nächstes Spiel in vier Tagen
const any = await db.game.findFirst({ where: { opponentId: opp.id } });
const when = new Date(Date.now() + 4 * 864e5); when.setHours(17, 0, 0, 0);
await db.game.create({ data: { coachId: any.coachId, teamId: team.id, opponentName: opp.name, opponentId: opp.id, location: 'away', status: 'scheduled', type: any.type, scheduledAt: when, season: any.season, halves: 2, halfSeconds: 1800 } });
console.log('OPPONENT_ID=' + opp.id);
await db.$disconnect();
