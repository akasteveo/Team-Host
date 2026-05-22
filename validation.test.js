const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { validateTeam } = require('./validation');

describe('validateTeam', () => {
  it('returns no errors for a valid team', () => {
    const errors = validateTeam({ name: 'Alpha', description: 'First team', members: ['alice@example.com'] });
    assert.deepEqual(errors, []);
  });

  it('errors when name is missing', () => {
    const errors = validateTeam({ description: 'No name team' });
    assert.ok(errors.some((e) => e.includes('name')));
  });

  it('errors when name is an empty string', () => {
    const errors = validateTeam({ name: '   ', description: 'Bad name' });
    assert.ok(errors.some((e) => e.includes('name')));
  });

  it('errors when description is missing', () => {
    const errors = validateTeam({ name: 'Alpha' });
    assert.ok(errors.some((e) => e.includes('description')));
  });

  it('errors when members is not an array', () => {
    const errors = validateTeam({ name: 'Alpha', description: 'Valid', members: 'bob' });
    assert.ok(errors.some((e) => e.includes('members')));
  });

  it('errors when members contains a non-string entry', () => {
    const errors = validateTeam({ name: 'Alpha', description: 'Valid', members: [42] });
    assert.ok(errors.some((e) => e.includes('members')));
  });

  it('accepts missing members (defaults to empty array)', () => {
    const errors = validateTeam({ name: 'Alpha', description: 'Valid' });
    assert.deepEqual(errors, []);
  });
});
