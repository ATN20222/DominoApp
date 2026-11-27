import { useState, useRef } from 'react';
import { useI18n } from '../i18n/I18nContext';
import PlayerCard from './PlayerCard';
import ScoreInput from './ScoreInput';
import { PlusIcon, CloseIcon } from './Icons';

function getCountText(count, mode, lang, t) {
  if (lang === 'ar') {
    if (mode === 'teams') {
      if (count === 1) return 'فريق واحد';
      if (count === 2) return 'فريقان';
      if (count >= 3 && count <= 10) return `${count} فرق`;
      return `${count} فريق`;
    }
    if (count === 1) return 'لاعب واحد';
    if (count === 2) return 'لاعبان';
    if (count >= 3 && count <= 10) return `${count} لاعبين`;
    return `${count} لاعب`;
  }
  const unit =
    mode === 'teams'
      ? count === 1
        ? t('team')
        : t('teams')
      : count === 1
        ? t('player')
        : t('players');
  return `${count} ${unit}`;
}

function getEntriesText(count, lang, t) {
  if (lang === 'ar') {
    if (count === 1) return 'عملية واحدة';
    if (count === 2) return 'عمليتان';
    if (count >= 3 && count <= 10) return `${count} عمليات`;
    return `${count} عملية`;
  }
  return `${count} ${count === 1 ? t('entrySingular') : t('entryPlural')}`;
}

export default function Scoreboard({
  mode,
  gameTitle,
  allowDecimals,
  rankedParticipants,
  allParticipants,
  history,
  selectedParticipantId,
  recentlyUpdatedId,
  entryFeedback,
  onSelectParticipant,
  onAddScore,
  onUpdateScore,
  onRenameParticipant,
  onRequestRemoveParticipant,
  onAddParticipantInGame,
  onNewGame,
}) {
  const { lang, t } = useI18n();
  const [isAddingMidGame, setIsAddingMidGame] = useState(false);
  const [newName, setNewName] = useState('');
  const newNameInputRef = useRef(null);

  const isTeams = mode === 'teams';

  // Map latest history entry per participant for delta indicators
  const latestByParticipant = new Map();
  for (let i = history.length - 1; i >= 0; i--) {
    const item = history[i];
    if (!latestByParticipant.has(item.participantId)) {
      latestByParticipant.set(item.participantId, item);
    }
  }

  const handleOpenAdd = () => {
    setIsAddingMidGame(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    onAddParticipantInGame(trimmed);
    setNewName('');
    setIsAddingMidGame(false);
  };

  return (
    <div className="scoreboard-column">
      <section className="scoreboard-panel" aria-label={t('liveScoreboard')}>
        <div className="scoreboard-header">
          <div className="scoreboard-title-block">
            <h1 className="scoreboard-title">
              {gameTitle.trim() ? gameTitle.trim() : t('liveScoreboard')}
            </h1>
            <p className="scoreboard-meta">
              <span>{isTeams ? t('teamsMode') : t('individualMode')}</span>
              <span aria-hidden="true"> · </span>
              <span>{getCountText(allParticipants.length, mode, lang, t)}</span>
              <span aria-hidden="true"> · </span>
              <span>{getEntriesText(history.length, lang, t)}</span>
            </p>
          </div>

          {!isAddingMidGame && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleOpenAdd}
            >
              <PlusIcon size={15} />
              <span>{isTeams ? t('addTeamLabel') : t('addPlayerLabel')}</span>
            </button>
          )}
        </div>

        {isAddingMidGame && (
          <form className="midgame-add-form" onSubmit={handleAddSubmit}>
            <input
              ref={newNameInputRef}
              type="text"
              className="text-input compact-input"
              placeholder={
                isTeams ? t('newTeamPlaceholder') : t('newPlayerPlaceholder')
              }
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setIsAddingMidGame(false);
                  setNewName('');
                }
              }}
              autoFocus
              maxLength={32}
              aria-label={isTeams ? t('newTeamAria') : t('newPlayerAria')}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              {t('add')}
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setIsAddingMidGame(false);
                setNewName('');
              }}
              aria-label={t('cancelAddingAria')}
            >
              <CloseIcon size={16} />
            </button>
          </form>
        )}

        {rankedParticipants.length === 0 ? (
          <div className="empty-scoreboard">
            <p className="empty-state-title">
              {isTeams
                ? t('emptyBoardTeamsTitle')
                : t('emptyBoardIndividualTitle')}
            </p>
            <p className="empty-state-desc">
              {isTeams
                ? t('emptyBoardTeamsDesc')
                : t('emptyBoardIndividualDesc')}
            </p>
            <div className="empty-state-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleOpenAdd}
              >
                <PlusIcon size={15} />
                <span>{isTeams ? t('addTeamLabel') : t('addPlayerLabel')}</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onNewGame}
              >
                {t('setupNewGame')}
              </button>
            </div>
          </div>
        ) : (
          <div className="player-list" role="list">
            {rankedParticipants.map((participant) => (
              <div key={participant.id} role="listitem">
                <PlayerCard
                  participant={participant}
                  allParticipants={allParticipants}
                  allowDecimals={allowDecimals}
                  lastEntryForPlayer={latestByParticipant.get(participant.id)}
                  isRecentlyUpdated={recentlyUpdatedId === participant.id}
                  isSelected={selectedParticipantId === participant.id}
                  onSelectForEntry={onSelectParticipant}
                  onRename={onRenameParticipant}
                  onUpdateScore={onUpdateScore}
                  onRequestRemove={onRequestRemoveParticipant}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      <ScoreInput
        mode={mode}
        participants={allParticipants}
        allowDecimals={allowDecimals}
        selectedParticipantId={selectedParticipantId}
        onSelectParticipant={onSelectParticipant}
        onAddScore={onAddScore}
        feedback={entryFeedback}
      />
    </div>
  );
}
