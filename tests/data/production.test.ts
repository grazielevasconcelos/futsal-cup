import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { loadCompetitionResult } from '../../src/lib/data/load';

describe('fonte pública 2026', () => {
  it('é válida e tem exatamente 3 times e 8 partidas', () => {
    const result = loadCompetitionResult('data/2026/copa.yaml');

    expect(result.errors).toEqual([]);
    expect(result.competition?.teams).toHaveLength(3);
    expect(result.competition?.matches).toHaveLength(8);

    const teamB = result.competition?.teams.find((team) => team.id === 'tb');
    expect(teamB?.players.filter((player) => player.leftAt === null)).toHaveLength(9);
    expect(teamB?.players.find((player) => player.id === 'p-025')?.nickname).toBe('Elisa');
    expect(teamB?.displayName).toBe('Time B de Bola');
    expect(teamB?.logo).toBe('/images/times/tb-time-bola.webp');

    const teamC = result.competition?.teams.find((team) => team.id === 'tc');
    expect(teamC?.displayName).toBe('Sem Horas');
    expect(teamC?.logo).toBe('/images/times/tc-sem-horas.webp');

    const ids = result.competition?.matches.map((item) => item.id);
    expect(ids).toContain('semi');
    expect(ids).toContain('final');

    // Grupo concluído: semifinalistas definidos; finalistas só após a semifinal
    expect(result.competition?.semifinalists).toEqual(['ta', 'tc']);
    expect(result.competition?.finalists).toEqual(['tb', 'ta']);
  });

  it('não publica o fixture de temporada concluída', () => {
    const production = readFileSync('data/2026/copa.yaml', 'utf8');
    const fixture = readFileSync('tests/fixtures/valida.yaml', 'utf8');

    expect(production).not.toBe(fixture);
  });
});
