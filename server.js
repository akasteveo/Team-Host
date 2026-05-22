const express = require('express');
const { validateTeam } = require('./validation');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory store
const teams = new Map();
let nextId = 1;

// TODO: Replace in-memory store with a real database (e.g. SQLite or Postgres)

// TODO: Add authentication middleware so only authorised users can modify teams

app.get('/teams', (req, res) => {
  // TODO: Add pagination (limit/offset query params) for large team lists
  res.json(Array.from(teams.values()));
});

app.get('/teams/:id', (req, res) => {
  const team = teams.get(Number(req.params.id));
  if (!team) return res.status(404).json({ error: 'Team not found' });
  res.json(team);
});

app.post('/teams', (req, res) => {
  const errors = validateTeam(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { name, description, members = [] } = req.body;
  const team = { id: nextId++, name: name.trim(), description: description.trim(), members };
  teams.set(team.id, team);
  res.status(201).json(team);
});

app.post('/teams/:id/members', (req, res) => {
  const team = teams.get(Number(req.params.id));
  if (!team) return res.status(404).json({ error: 'Team not found' });
  // TODO: Validate that the member email is unique within the team
  const { member } = req.body;
  team.members.push(member);
  res.json(team);
});

app.delete('/teams/:id/members/:member', (req, res) => {
  const team = teams.get(Number(req.params.id));
  if (!team) return res.status(404).json({ error: 'Team not found' });
  team.members = team.members.filter((m) => m !== req.params.member);
  res.json(team);
});

app.listen(PORT, () => {
  console.log(`Team-Host listening on port ${PORT}`);
});

module.exports = app;
