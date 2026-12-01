const API_BASE = '/api';

export async function fetchFields() {
  const res = await fetch(`${API_BASE}/fields`);
  if (!res.ok) throw new Error('Failed to fetch fields');
  return res.json();
}

export async function fetchWells(field = 'Donggi') {
  const res = await fetch(`${API_BASE}/wells?field=${encodeURIComponent(field)}`);
  if (!res.ok) throw new Error('Failed to fetch wells');
  return res.json();
}

export async function fetchWellDetail(id, field = 'Donggi') {
  const res = await fetch(`${API_BASE}/wells/${id}?field=${encodeURIComponent(field)}`);
  if (!res.ok) throw new Error('Failed to fetch well details');
  return res.json();
}

export async function fetchFieldSummary(field = 'Donggi') {
  const res = await fetch(`${API_BASE}/field-summary?field=${encodeURIComponent(field)}`);
  if (!res.ok) throw new Error('Failed to fetch field summary');
  return res.json();
}

export async function fetchCrossSection(field = 'Donggi') {
  const res = await fetch(`${API_BASE}/cross-section?field=${encodeURIComponent(field)}`);
  if (!res.ok) throw new Error('Failed to fetch cross section');
  return res.json();
}

export async function predictRisk(payload) {
  const res = await fetch(`${API_BASE}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to run AI prediction');
  return res.json();
}
