import { useI18n } from '../i18n/I18nContext';
import {
  formatScore,
  formatDelta,
  formatTimestamp,
} from '../utils/gameLogic';
import { HistoryIcon, UndoIcon, TrashIcon } from './Icons';

export default function ScoreHistory({
  history,
  onUndoLatest,
  onRemoveEntry,
}) {
  const { lang, t } = useI18n();
  const reversedHistory = [...history].reverse();

  return (
    <aside className="history-panel" aria-label={t('scoreHistoryTitle')}>
      <div className="history-header">
        <div className="history-title-wrap">
          <HistoryIcon size={17} />
          <h2 className="section-heading">{t('scoreHistoryTitle')}</h2>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onUndoLatest}
          disabled={history.length === 0}
          title={t('undoLatestTitle')}
        >
          <UndoIcon size={14} />
          <span>{t('undoLast')}</span>
        </button>
      </div>

      {reversedHistory.length === 0 ? (
        <div className="empty-history">
          <p className="empty-history-title">{t('noHistoryTitle')}</p>
          <p className="empty-history-desc">{t('noHistoryDesc')}</p>
        </div>
      ) : (
        <ul className="history-list">
          {reversedHistory.map((entry, index) => {
            const isPositive = entry.delta > 0;
            const isNegative = entry.delta < 0;
            const deltaClass = isPositive
              ? 'delta-up'
              : isNegative
                ? 'delta-down'
                : 'delta-neutral';

            const deltaText = formatDelta(entry.delta);

            return (
              <li key={entry.id} className="history-item">
                <div className="history-item-main">
                  <div className="history-item-top">
                    <span className="history-participant">
                      {entry.participantName}
                    </span>
                    <span className={`history-delta ${deltaClass}`} dir="ltr">
                      {deltaText}
                    </span>
                  </div>

                  <div className="history-item-meta">
                    <span className="history-transition" dir="ltr">
                      {formatScore(entry.previousScore)} → {formatScore(entry.newScore)}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>
                      {entry.type === 'edit'
                        ? t('historyTypeEdited')
                        : t('historyTypeAdded')}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <time dateTime={entry.timestamp}>
                      {formatTimestamp(entry.timestamp, lang)}
                    </time>
                    {index === 0 && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span className="latest-marker">{t('latest')}</span>
                      </>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  className="icon-btn icon-btn-danger history-delete-btn"
                  onClick={() => onRemoveEntry(entry.id)}
                  aria-label={t('removeHistoryAria', {
                    name: entry.participantName,
                    delta: deltaText,
                  })}
                  title={t('removeHistoryTitle')}
                >
                  <TrashIcon size={14} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
