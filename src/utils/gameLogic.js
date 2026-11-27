export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function roundScore(value) {
  const rounded = Math.round(value * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function formatScore(value) {
  const safe = roundScore(Number(value) || 0);
  if (Number.isInteger(safe)) {
    return safe.toString();
  }
  return safe.toFixed(2).replace(/\.?0+$/, '');
}

export function formatDelta(delta) {
  const safe = roundScore(Number(delta) || 0);
  const formatted = formatScore(Math.abs(safe));
  if (safe > 0) return `+${formatted}`;
  if (safe < 0) return `-${formatted}`;
  return '0';
}

export function parseScoreValue(rawInput, allowDecimals = false) {
  const trimmed = String(rawInput ?? '').trim();
  if (!trimmed) {
    return { valid: false, errorKey: 'errEmptyScore' };
  }
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
    return { valid: false, errorKey: 'errInvalidNumber' };
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num)) {
    return { valid: false, errorKey: 'errInvalidFinite' };
  }
  if (!allowDecimals && !Number.isInteger(num)) {
    return { valid: false, errorKey: 'errWholeNumbersOnly' };
  }
  return { valid: true, value: roundScore(num) };
}

export function getOrdinalRank(rank, lang = 'en') {
  if (lang === 'ar') {
    if (rank === 1) return 'الأول';
    if (rank === 2) return 'الثاني';
    if (rank === 3) return 'الثالث';
    return `المركز ${rank}`;
  }

  const mod100 = rank % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${rank}th`;
  switch (rank % 10) {
    case 1:
      return `${rank}st`;
    case 2:
      return `${rank}nd`;
    case 3:
      return `${rank}rd`;
    default:
      return `${rank}th`;
  }
}

export function sortAndRankParticipants(participants, lang = 'en') {
  const sorted = [...participants].sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return (a.createdOrder ?? 0) - (b.createdOrder ?? 0);
  });

  const scoreCounts = new Map();
  for (const p of sorted) {
    scoreCounts.set(p.score, (scoreCounts.get(p.score) || 0) + 1);
  }

  const hasActivity = sorted.some((p) => p.score !== 0);

  let currentRank = 1;
  return sorted.map((participant, index) => {
    if (index > 0 && participant.score !== sorted[index - 1].score) {
      currentRank = index + 1;
    }
    const isTied = (scoreCounts.get(participant.score) || 0) > 1;
    return {
      ...participant,
      rank: currentRank,
      ordinalRank: getOrdinalRank(currentRank, lang),
      isTied,
      hasActivity,
    };
  });
}

/**
 * Rebuilds all participant scores and history entry running totals
 * chronologically from a zero baseline so any undo or entry deletion
 * leaves the scoreboard and history 100% consistent.
 */
export function reconcileState(participants, history) {
  const nameMap = new Map(participants.map((p) => [p.id, p.name]));
  const runningScores = new Map(participants.map((p) => [p.id, 0]));

  const reconciledHistory = history.map((entry) => {
    const prevScore = runningScores.get(entry.participantId) ?? 0;
    const nextScore = roundScore(prevScore + entry.delta);
    runningScores.set(entry.participantId, nextScore);

    return {
      ...entry,
      participantName: nameMap.get(entry.participantId) ?? entry.participantName,
      previousScore: prevScore,
      newScore: nextScore,
    };
  });

  const reconciledParticipants = participants.map((participant) => ({
    ...participant,
    score: runningScores.get(participant.id) ?? 0,
  }));

  return {
    participants: reconciledParticipants,
    history: reconciledHistory,
  };
}

export function getParticipantLabel(participant, allParticipants) {
  const sameNameParticipants = allParticipants.filter(
    (p) => p.name.trim().toLowerCase() === participant.name.trim().toLowerCase()
  );
  if (sameNameParticipants.length <= 1) {
    return participant.name;
  }
  const duplicateIndex =
    sameNameParticipants.findIndex((p) => p.id === participant.id) + 1;
  return `${participant.name} (#${duplicateIndex})`;
}

export function formatTimestamp(isoString, lang = 'en') {
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString(lang === 'ar' ? 'ar-u-nu-latn' : undefined, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return '';
  }
}
