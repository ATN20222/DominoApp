import { useState, useRef, useEffect } from 'react';
import { useI18n } from '../i18n/I18nContext';
import {
  formatScore,
  formatDelta,
  parseScoreValue,
  getParticipantLabel,
} from '../utils/gameLogic';
import {
  CrownIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon,
  CloseIcon,
} from './Icons';

export default function PlayerCard({
  participant,
  allParticipants,
  allowDecimals,
  lastEntryForPlayer,
  isRecentlyUpdated,
  isSelected,
  onSelectForEntry,
  onRename,
  onUpdateScore,
  onRequestRemove,
}) {
  const { t } = useI18n();
  const [isEditingScore, setIsEditingScore] = useState(false);
  const [scoreDraft, setScoreDraft] = useState('');
  const [scoreError, setScoreError] = useState('');

  const [isEditingName, setIsEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState('');

  const scoreInputRef = useRef(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (isEditingScore && scoreInputRef.current) {
      scoreInputRef.current.focus();
      scoreInputRef.current.select();
    }
  }, [isEditingScore]);

  useEffect(() => {
    if (isEditingName && nameInputRef.current) {
      nameInputRef.current.focus();
      nameInputRef.current.select();
    }
  }, [isEditingName]);

  const showPodiumTier = participant.hasActivity || !participant.isTied;
  let tierClass = 'tier-rest';
  if (showPodiumTier) {
    if (participant.rank === 1) tierClass = 'tier-1';
    else if (participant.rank === 2) tierClass = 'tier-2';
    else if (participant.rank === 3) tierClass = 'tier-3';
  }

  const flashClass = isRecentlyUpdated
    ? lastEntryForPlayer?.delta >= 0
      ? 'flash-positive'
      : 'flash-negative'
    : '';

  const duplicateLabel = getParticipantLabel(participant, allParticipants);
  const hasDuplicateSuffix = duplicateLabel !== participant.name;

  const beginScoreEdit = () => {
    setScoreDraft(formatScore(participant.score));
    setScoreError('');
    setIsEditingScore(true);
  };

  const cancelScoreEdit = () => {
    setIsEditingScore(false);
    setScoreDraft('');
    setScoreError('');
  };

  const toggleDraftSign = () => {
    const trimmed = scoreDraft.trim();
    if (!trimmed) {
      setScoreDraft('-');
      scoreInputRef.current?.focus();
      return;
    }
    if (trimmed.startsWith('-')) {
      setScoreDraft(trimmed.slice(1));
    } else if (trimmed.startsWith('+')) {
      setScoreDraft('-' + trimmed.slice(1));
    } else {
      setScoreDraft('-' + trimmed);
    }
    scoreInputRef.current?.focus();
  };

  const submitScoreEdit = (e) => {
    if (e) e.preventDefault();
    const parsed = parseScoreValue(scoreDraft, allowDecimals);
    if (!parsed.valid) {
      setScoreError(t(parsed.errorKey));
      return;
    }
    onUpdateScore(participant.id, parsed.value);
    setIsEditingScore(false);
    setScoreError('');
  };

  const beginNameEdit = () => {
    setNameDraft(participant.name);
    setIsEditingName(true);
  };

  const cancelNameEdit = () => {
    setIsEditingName(false);
    setNameDraft('');
  };

  const submitNameEdit = (e) => {
    if (e) e.preventDefault();
    const trimmed = nameDraft.trim();
    if (!trimmed) return;
    if (trimmed !== participant.name) {
      onRename(participant.id, trimmed);
    }
    setIsEditingName(false);
  };

  const formattedScore = formatScore(participant.score);

  return (
    <article
      className={`player-card ${tierClass} ${flashClass} ${
        isSelected ? 'is-selected' : ''
      }`}
      aria-label={t('playerCardAria', {
        name: participant.name,
        rank: participant.rank,
        score: formattedScore,
      })}
    >
      <div className="player-rank-col">
        <div className="rank-badge">
          {showPodiumTier && participant.rank === 1 ? (
            <span className="rank-crown" aria-hidden="true">
              <CrownIcon size={16} />
            </span>
          ) : null}
          <span className="rank-number" dir="ltr">
            {participant.rank}
          </span>
        </div>
        <span className="rank-caption">
          {participant.ordinalRank}
          {participant.isTied ? ` · ${t('tied')}` : ''}
        </span>
      </div>

      <div className="player-info-col">
        {isEditingName ? (
          <form className="inline-name-form" onSubmit={submitNameEdit}>
            <input
              ref={nameInputRef}
              type="text"
              className="text-input compact-input"
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') cancelNameEdit();
              }}
              maxLength={32}
              aria-label={t('renameParticipantAria', {
                name: participant.name,
              })}
            />
            <button
              type="submit"
              className="icon-btn icon-btn-confirm"
              aria-label={t('saveNameAria')}
            >
              <CheckIcon size={16} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={cancelNameEdit}
              aria-label={t('cancelRenameAria')}
            >
              <CloseIcon size={16} />
            </button>
          </form>
        ) : (
          <div className="player-name-row">
            <button
              type="button"
              className="player-select-trigger"
              onClick={() => onSelectForEntry(participant.id)}
              title={t('selectForEntryTitle')}
            >
              <span className="player-name">{participant.name}</span>
              {hasDuplicateSuffix && (
                <span className="duplicate-tag" dir="ltr">
                  {duplicateLabel.slice(participant.name.length).trim()}
                </span>
              )}
            </button>

            <div className="player-row-actions">
              <button
                type="button"
                className="icon-btn subtle-action"
                onClick={beginNameEdit}
                aria-label={t('renameParticipantAria', {
                  name: participant.name,
                })}
                title={t('rename')}
              >
                <PencilIcon size={14} />
              </button>
              <button
                type="button"
                className="icon-btn subtle-action icon-btn-danger"
                onClick={() => onRequestRemove(participant)}
                aria-label={t('removeParticipantAria', {
                  name: participant.name,
                })}
                title={t('remove')}
              >
                <TrashIcon size={14} />
              </button>
            </div>
          </div>
        )}

        <div className="player-meta-row">
          {showPodiumTier && participant.rank === 1 && !participant.isTied && (
            <span className="leader-label">{t('leader')}</span>
          )}
          {lastEntryForPlayer && (
            <span
              className={`last-delta ${
                lastEntryForPlayer.delta > 0
                  ? 'delta-up'
                  : lastEntryForPlayer.delta < 0
                    ? 'delta-down'
                    : 'delta-neutral'
              }`}
            >
              {t('lastDeltaLabel')}{' '}
              <span dir="ltr">{formatDelta(lastEntryForPlayer.delta)}</span>
            </span>
          )}
        </div>
      </div>

      <div className="player-score-col">
        {isEditingScore ? (
          <div className="inline-score-editor">
            <form className="inline-score-form" onSubmit={submitScoreEdit}>
              <button
                type="button"
                className="sign-toggle-btn compact-sign-btn"
                onClick={toggleDraftSign}
                aria-label={t('toggleSignAria')}
                title={t('toggleSignTitle')}
                dir="ltr"
              >
                +/−
              </button>
              <input
                ref={scoreInputRef}
                type="text"
                inputMode="decimal"
                dir="ltr"
                className="score-edit-input"
                value={scoreDraft}
                onChange={(e) => {
                  setScoreDraft(e.target.value);
                  if (scoreError) setScoreError('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') cancelScoreEdit();
                }}
                aria-label={t('editScoreAria', { name: participant.name })}
              />
              <button
                type="submit"
                className="icon-btn icon-btn-confirm"
                aria-label={t('saveScoreAria')}
              >
                <CheckIcon size={16} />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={cancelScoreEdit}
                aria-label={t('cancelScoreEditAria')}
              >
                <CloseIcon size={16} />
              </button>
            </form>
            {scoreError && (
              <span className="inline-score-error" role="alert">
                {scoreError}
              </span>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="score-display-btn"
            onClick={beginScoreEdit}
            aria-label={t('scoreDisplayAria', {
              score: formattedScore,
              name: participant.name,
            })}
            title={t('clickToEditScoreTitle')}
          >
            <span className="score-value" dir="ltr">
              {formattedScore}
            </span>
            <span className="score-edit-hint">{t('edit')}</span>
          </button>
        )}
      </div>
    </article>
  );
}
