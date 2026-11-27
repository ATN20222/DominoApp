const STORAGE_KEY = 'scoreboard_night_state_v1';

export const DEFAULT_GAME_STATE = {
  screen: 'setup', // 'setup' | 'playing'
  mode: 'individual', // 'individual' | 'teams'
  gameTitle: '',
  allowDecimals: false,
  participants: [],
  history: [],
  selectedParticipantId: '',
  nextOrder: 0,
};

export function loadGameState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GAME_STATE;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_GAME_STATE;

    const mode = parsed.mode === 'teams' ? 'teams' : 'individual';
    const screen =
      parsed.screen === 'playing' && Array.isArray(parsed.participants)
        ? 'playing'
        : 'setup';

    const participants = Array.isArray(parsed.participants)
      ? parsed.participants
          .filter((p) => p && typeof p.id === 'string' && typeof p.name === 'string')
          .map((p, idx) => ({
            id: p.id,
            name: p.name,
            score: typeof p.score === 'number' && Number.isFinite(p.score) ? p.score : 0,
            createdOrder:
              typeof p.createdOrder === 'number' ? p.createdOrder : idx,
          }))
      : [];

    const history = Array.isArray(parsed.history)
      ? parsed.history.filter(
          (h) =>
            h &&
            typeof h.id === 'string' &&
            typeof h.participantId === 'string' &&
            typeof h.delta === 'number'
        )
      : [];

    const selectedExists = participants.some(
      (p) => p.id === parsed.selectedParticipantId
    );

    return {
      screen,
      mode,
      gameTitle: typeof parsed.gameTitle === 'string' ? parsed.gameTitle : '',
      allowDecimals: Boolean(parsed.allowDecimals),
      participants,
      history,
      selectedParticipantId: selectedExists
        ? parsed.selectedParticipantId
        : participants[0]?.id || '',
      nextOrder:
        typeof parsed.nextOrder === 'number'
          ? parsed.nextOrder
          : participants.length,
    };
  } catch {
    return DEFAULT_GAME_STATE;
  }
}

export function saveGameState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}

export function clearGameState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}
