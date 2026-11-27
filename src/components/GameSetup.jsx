import { useState, useRef } from 'react';
import { useI18n } from '../i18n/I18nContext';
import {
  UserIcon,
  UsersIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon,
  CloseIcon,
} from './Icons';

function getParticipantUnit(count, mode, lang, t) {
  if (lang === 'ar') {
    if (mode === 'teams') {
      if (count === 1) return 'فريق';
      if (count === 2) return 'فريقين';
      if (count >= 3 && count <= 10) return 'فرق';
      return count === 0 ? 'فريق' : 'فريقاً';
    }
    if (count === 1) return 'لاعب';
    if (count === 2) return 'لاعبين';
    if (count >= 3 && count <= 10) return 'لاعبين';
    return count === 0 ? 'لاعب' : 'لاعباً';
  }

  if (mode === 'teams') {
    return count === 1 ? t('team') : t('teams');
  }
  return count === 1 ? t('player') : t('players');
}

export default function GameSetup({
  mode,
  gameTitle,
  allowDecimals,
  participants,
  onChangeMode,
  onChangeGameTitle,
  onToggleDecimals,
  onAddParticipant,
  onRenameParticipant,
  onRemoveParticipant,
  onClearParticipants,
  onStartGame,
}) {
  const { lang, t } = useI18n();
  const [nameInput, setNameInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const nameInputRef = useRef(null);

  const isTeams = mode === 'teams';
  const canStart = participants.length >= 2;
  const remainingCount = 2 - participants.length;

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setInputError(isTeams ? t('enterTeamNameError') : t('enterPlayerNameError'));
      nameInputRef.current?.focus();
      return;
    }
    onAddParticipant(trimmed);
    setNameInput('');
    setInputError('');
    nameInputRef.current?.focus();
  };

  const startEditing = (participant) => {
    setEditingId(participant.id);
    setEditingName(participant.name);
  };

  const saveEdit = (id) => {
    const trimmed = editingName.trim();
    if (!trimmed) return;
    onRenameParticipant(id, trimmed);
    setEditingId(null);
    setEditingName('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName('');
  };

  const addedCountLabel = t(
    isTeams ? 'addedCountTeams' : 'addedCountIndividual',
    {
      count: participants.length,
      unit: getParticipantUnit(participants.length, mode, lang, t),
    }
  );

  const remainingUnit = isTeams
    ? remainingCount === 1
      ? t('teamLower')
      : t('teamsLower')
    : remainingCount === 1
      ? t('playerLower')
      : t('playersLower');

  return (
    <section className="setup-container" aria-label={t('setupTitle')}>
      <div className="setup-card">
        <div className="setup-header">
          <h1 className="setup-title">{t('setupTitle')}</h1>
          <p className="setup-subtitle">
            {isTeams ? t('setupSubtitleTeams') : t('setupSubtitleIndividual')}
          </p>
        </div>

        <div className="setup-section">
          <span className="field-label">{t('gameMode')}</span>
          <div className="mode-toggle" role="group" aria-label={t('gameMode')}>
            <button
              type="button"
              className={`mode-option ${mode === 'individual' ? 'is-active' : ''}`}
              onClick={() => onChangeMode('individual')}
              aria-pressed={mode === 'individual'}
            >
              <span className="mode-option-head">
                <UserIcon size={18} />
                <span>{t('individualMode')}</span>
              </span>
              <span className="mode-option-desc">{t('individualModeDesc')}</span>
            </button>

            <button
              type="button"
              className={`mode-option ${mode === 'teams' ? 'is-active' : ''}`}
              onClick={() => onChangeMode('teams')}
              aria-pressed={mode === 'teams'}
            >
              <span className="mode-option-head">
                <UsersIcon size={18} />
                <span>{t('teamsMode')}</span>
              </span>
              <span className="mode-option-desc">{t('teamsModeDesc')}</span>
            </button>
          </div>
        </div>

        <div className="setup-options-row">
          <div className="setup-title-field">
            <label htmlFor="game-title-input" className="field-label">
              {t('gameName')} <span className="optional-hint">{t('optional')}</span>
            </label>
            <input
              id="game-title-input"
              type="text"
              className="text-input"
              placeholder={
                isTeams
                  ? t('gameNamePlaceholderTeams')
                  : t('gameNamePlaceholderIndividual')
              }
              value={gameTitle}
              onChange={(e) => onChangeGameTitle(e.target.value)}
              maxLength={48}
            />
          </div>

          <label className="checkbox-toggle" htmlFor="allow-decimals-toggle">
            <input
              id="allow-decimals-toggle"
              type="checkbox"
              checked={allowDecimals}
              onChange={(e) => onToggleDecimals(e.target.checked)}
            />
            <span>{t('allowDecimals')}</span>
          </label>
        </div>

        <div className="setup-section">
          <label htmlFor="participant-name-input" className="field-label">
            {isTeams ? t('addTeamLabel') : t('addPlayerLabel')}
          </label>
          <form className="add-participant-form" onSubmit={handleAddSubmit}>
            <input
              ref={nameInputRef}
              id="participant-name-input"
              type="text"
              className="text-input"
              placeholder={
                isTeams ? t('addTeamPlaceholder') : t('addPlayerPlaceholder')
              }
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (inputError) setInputError('');
              }}
              maxLength={32}
              aria-invalid={Boolean(inputError)}
            />
            <button type="submit" className="btn btn-secondary add-btn">
              <PlusIcon size={18} />
              <span>{isTeams ? t('addTeamLabel') : t('addPlayerLabel')}</span>
            </button>
          </form>
          {inputError && (
            <p className="inline-error" role="alert">
              {inputError}
            </p>
          )}
        </div>

        <div className="setup-list-section">
          <div className="setup-list-header">
            <span className="setup-list-meta">
              {addedCountLabel}
              <span aria-hidden="true"> · </span>
              {t('minimumRequired')}
            </span>
            {participants.length > 0 && (
              <button
                type="button"
                className="text-link-btn"
                onClick={onClearParticipants}
              >
                {t('clearList')}
              </button>
            )}
          </div>

          {participants.length === 0 ? (
            <div className="empty-setup-list">
              {isTeams ? t('emptySetupTeams') : t('emptySetupIndividual')}
            </div>
          ) : (
            <ul className="setup-participant-list">
              {participants.map((participant, index) => {
                const isEditing = editingId === participant.id;
                return (
                  <li key={participant.id} className="setup-participant-item">
                    <span className="setup-item-index">{index + 1}.</span>

                    {isEditing ? (
                      <div className="setup-edit-row">
                        <input
                          type="text"
                          className="text-input compact-input"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              saveEdit(participant.id);
                            } else if (e.key === 'Escape') {
                              cancelEdit();
                            }
                          }}
                          autoFocus
                          maxLength={32}
                          aria-label={t('editParticipantAria', {
                            name: participant.name,
                          })}
                        />
                        <button
                          type="button"
                          className="icon-btn icon-btn-confirm"
                          onClick={() => saveEdit(participant.id)}
                          aria-label={t('saveNameAria')}
                        >
                          <CheckIcon size={16} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={cancelEdit}
                          aria-label={t('cancelRenameAria')}
                        >
                          <CloseIcon size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <span className="setup-item-name">{participant.name}</span>
                        <div className="setup-item-actions">
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => startEditing(participant)}
                            aria-label={t('renameParticipantAria', {
                              name: participant.name,
                            })}
                            title={t('rename')}
                          >
                            <PencilIcon size={15} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn icon-btn-danger"
                            onClick={() => onRemoveParticipant(participant.id)}
                            aria-label={t('removeParticipantAria', {
                              name: participant.name,
                            })}
                            title={t('remove')}
                          >
                            <TrashIcon size={15} />
                          </button>
                        </div>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="setup-footer">
          <button
            type="button"
            className="btn btn-primary start-game-btn"
            disabled={!canStart}
            onClick={onStartGame}
          >
            {t('startGame')}
          </button>
          {!canStart && (
            <p className="start-helper">
              {t('addMoreToStart', {
                count: remainingCount,
                unit: remainingUnit,
              })}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
