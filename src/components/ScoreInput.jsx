import { useState, useRef, useEffect } from 'react';
import { useI18n } from '../i18n/I18nContext';
import {
  formatScore,
  formatDelta,
  parseScoreValue,
  getParticipantLabel,
} from '../utils/gameLogic';
import { PlusIcon, CheckIcon } from './Icons';

export default function ScoreInput({
  mode,
  participants,
  allowDecimals,
  selectedParticipantId,
  onSelectParticipant,
  onAddScore,
  feedback,
}) {
  const { t } = useI18n();
  const [amountInput, setAmountInput] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const isTeams = mode === 'teams';
  const entityLabel = isTeams ? t('team') : t('player');

  useEffect(() => {
    if (!participants.length) return;
    const stillExists = participants.some((p) => p.id === selectedParticipantId);
    if (!stillExists) {
      onSelectParticipant(participants[0].id);
    }
  }, [participants, selectedParticipantId, onSelectParticipant]);

  const handleToggleSign = () => {
    const trimmed = amountInput.trim();
    if (!trimmed) {
      setAmountInput('-');
      inputRef.current?.focus();
      return;
    }
    if (trimmed.startsWith('-')) {
      setAmountInput(trimmed.slice(1));
    } else if (trimmed.startsWith('+')) {
      setAmountInput('-' + trimmed.slice(1));
    } else {
      setAmountInput('-' + trimmed);
    }
    setError('');
    inputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedParticipantId) {
      setError(
        isTeams
          ? t('selectParticipantFirstTeams')
          : t('selectParticipantFirstIndividual')
      );
      return;
    }

    const parsed = parseScoreValue(amountInput, allowDecimals);
    if (!parsed.valid) {
      setError(t(parsed.errorKey));
      inputRef.current?.focus();
      return;
    }

    if (parsed.value === 0) {
      setError(t('nonZeroScoreError'));
      inputRef.current?.focus();
      return;
    }

    onAddScore(selectedParticipantId, parsed.value);
    setAmountInput('');
    setError('');
    inputRef.current?.focus();
  };

  const isDisabled = participants.length === 0;

  return (
    <section className="score-entry-panel" aria-label={t('addScoreTitle')}>
      <div className="score-entry-header">
        <h2 className="section-heading">{t('addScoreTitle')}</h2>
        <span className="score-entry-tip">{t('addScoreTip')}</span>
      </div>

      <form className="score-entry-form" onSubmit={handleSubmit} noValidate>
        <div className="entry-field-group entry-select-group">
          <label htmlFor="score-participant-select" className="field-label">
            {entityLabel}
          </label>
          <select
            id="score-participant-select"
            className="select-input"
            value={selectedParticipantId}
            onChange={(e) => {
              onSelectParticipant(e.target.value);
              if (error) setError('');
            }}
            disabled={isDisabled}
          >
            {participants.length === 0 ? (
              <option value="">
                {isTeams
                  ? t('noParticipantsOptionTeams')
                  : t('noParticipantsOptionIndividual')}
              </option>
            ) : (
              participants.map((p) => (
                <option key={p.id} value={p.id}>
                  {getParticipantLabel(p, participants)} ({formatScore(p.score)})
                </option>
              ))
            )}
          </select>
        </div>

        <div className="entry-field-group entry-amount-group">
          <label htmlFor="score-amount-input" className="field-label">
            {t('pointsLabel')}
          </label>
          <div className="amount-input-wrap">
            <button
              type="button"
              className="sign-toggle-btn"
              onClick={handleToggleSign}
              disabled={isDisabled}
              aria-label={t('toggleSignAria')}
              title={t('toggleSignTitle')}
              dir="ltr"
            >
              +/−
            </button>
            <input
              ref={inputRef}
              id="score-amount-input"
              type="text"
              inputMode="decimal"
              dir="ltr"
              className="text-input score-amount-input"
              placeholder={
                allowDecimals
                  ? t('pointsPlaceholderDec')
                  : t('pointsPlaceholderInt')
              }
              value={amountInput}
              onChange={(e) => {
                setAmountInput(e.target.value);
                if (error) setError('');
              }}
              disabled={isDisabled}
              aria-invalid={Boolean(error)}
            />
          </div>
        </div>

        <div className="entry-submit-group">
          <button
            type="submit"
            className="btn btn-primary add-score-btn"
            disabled={isDisabled}
          >
            <PlusIcon size={18} />
            <span>{t('addScoreTitle')}</span>
          </button>
        </div>
      </form>

      {error && (
        <p className="inline-error entry-feedback-error" role="alert">
          {error}
        </p>
      )}

      {!error && feedback && (
        <div
          key={feedback.id}
          className="entry-feedback-banner"
          role="status"
          aria-live="polite"
        >
          <CheckIcon size={15} />
          <span>
            {t('addedFeedback', {
              delta: formatDelta(feedback.delta),
              name: feedback.participantName,
            })}
            <span aria-hidden="true"> · </span>
            {t('totalLabel', { total: formatScore(feedback.newScore) })}
          </span>
        </div>
      )}
    </section>
  );
}
