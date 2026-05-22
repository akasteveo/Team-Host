function validateTeam(body) {
  const errors = [];

  if (!body || typeof body.name !== 'string' || body.name.trim() === '') {
    errors.push('name is required and must be a non-empty string');
  }

  if (!body || typeof body.description !== 'string' || body.description.trim() === '') {
    errors.push('description is required and must be a non-empty string');
  }

  if (body && body.members !== undefined) {
    if (
      !Array.isArray(body.members) ||
      body.members.some((m) => typeof m !== 'string' || m.trim() === '')
    ) {
      errors.push('members must be an array of non-empty strings');
    }
  }

  return errors;
}

module.exports = { validateTeam };
