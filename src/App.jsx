import { useState, useEffect, useMemo, useCallback } from 'react';
import { useI18n } from './i18n/I18nContext';
import GameSetup from './components/GameSetup';
import Scoreboard from './components/Scoreboard';
import ScoreHistory from './components/ScoreHistory';
import ConfirmDialog from './components/ConfirmDialog';
import { UndoIcon, ResetIcon, TrashIcon, PlusIcon } from './components/Icons';
import {
  DEFAULT_GAME_STATE,
  loadGameState,
  saveGameState,
  clearGameState,
} from './utils/storage';
import {
  generateId,
  roundScore,
  sortAndRankParticipants,
  reconcileState,
  getParticipantLabel,
} from './utils/gameLogic';

export default function App() {
  const { lang, setLang, t } = useI18n();
  const [gameState, setGameState] = useState(() => loadGameState());
  const [recentlyUpdatedId, setRecentlyUpdatedId] = useState(null);
  const [entryFeedback, setEntryFeedback] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: '',
    variant: 'danger',
    onConfirm: () => {},
  });

  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  useEffect(() => {
    if (!recentlyUpdatedId) return;
    const timer = window.setTimeout(() => {
      setRecentlyUpdatedId(null);
    }, 1300);
    return () => window.clearTimeout(timer);
  }, [recentlyUpdatedId]);

  useEffect(() => {
    if (!entryFeedback) return;
    const timer = window.setTimeout(() => {
      setEntryFeedback(null);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [entryFeedback]);

  const rankedParticipants = useMemo(
    () => sortAndRankParticipants(gameState.participants, lang),
    [gameState.participants, lang]
  );

  const closeConfirm = useCallback(() => {
    setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
  }, []);

  // Setup handlers
  const handleChangeMode = (mode) => {
    setGameState((prev) => ({ ...prev, mode }));
  };

  const handleChangeGameTitle = (gameTitle) => {
    setGameState((prev) => ({ ...prev, gameTitle }));
  };

  const handleToggleDecimals = (allowDecimals) => {
    setGameState((prev) => ({ ...prev, allowDecimals }));
  };

  const handleAddParticipantSetup = (name) => {
    setGameState((prev) => {
      const newParticipant = {
        id: generateId(),
        name,
        score: 0,
        createdOrder: prev.nextOrder,
      };
      return {
        ...prev,
        participants: [...prev.participants, newParticipant],
        selectedParticipantId:
          prev.selectedParticipantId || newParticipant.id,
        nextOrder: prev.nextOrder + 1,
      };
    });
  };

  const handleRenameParticipant = (id, nextName) => {
    setGameState((prev) => {
      const updatedParticipants = prev.participants.map((p) =>
        p.id === id ? { ...p, name: nextName } : p
      );
      const updatedHistory = prev.history.map((h) =>
        h.participantId === id ? { ...h, participantName: nextName } : h
      );
      return {
        ...prev,
        participants: updatedParticipants,
        history: updatedHistory,
      };
    });
  };

  const handleRemoveParticipantSetup = (id) => {
    setGameState((prev) => {
      const filtered = prev.participants.filter((p) => p.id !== id);
      return {
        ...prev,
        participants: filtered,
        selectedParticipantId:
          prev.selectedParticipantId === id
            ? filtered[0]?.id || ''
            : prev.selectedParticipantId,
      };
    });
  };

  const handleClearSetupList = () => {
    setGameState((prev) => ({
      ...prev,
      participants: [],
      selectedParticipantId: '',
    }));
  };

  const handleStartGame = () => {
    setGameState((prev) => {
      if (prev.participants.length < 2) return prev;
      const resetParticipants = prev.participants.map((p) => ({
        ...p,
        score: 0,
      }));
      return {
        ...prev,
        screen: 'playing',
        participants: resetParticipants,
        history: [],
        selectedParticipantId: resetParticipants[0]?.id || '',
      };
    });
    setEntryFeedback(null);
  };

  // Active game handlers
  const handleSelectParticipant = useCallback((id) => {
    setGameState((prev) => ({
      ...prev,
      selectedParticipantId: id,
    }));
  }, []);

  const handleAddParticipantInGame = (name) => {
    setGameState((prev) => {
      const newParticipant = {
        id: generateId(),
        name,
        score: 0,
        createdOrder: prev.nextOrder,
      };
      return {
        ...prev,
        participants: [...prev.participants, newParticipant],
        selectedParticipantId:
          prev.selectedParticipantId || newParticipant.id,
        nextOrder: prev.nextOrder + 1,
      };
    });
  };

  const handleAddScore = (participantId, delta) => {
    const cleanDelta = roundScore(delta);
    if (cleanDelta === 0) return;

    const currentTarget = gameState.participants.find(
      (p) => p.id === participantId
    );
    if (!currentTarget) return;

    const entryId = generateId();
    const timestamp = new Date().toISOString();
    const expectedDisplayName = getParticipantLabel(
      currentTarget,
      gameState.participants
    );
    const expectedNewScore = roundScore(currentTarget.score + cleanDelta);

    setGameState((prev) => {
      const target = prev.participants.find((p) => p.id === participantId);
      if (!target) return prev;

      const previousScore = target.score;
      const newScore = roundScore(previousScore + cleanDelta);
      const displayName = getParticipantLabel(target, prev.participants);

      const historyEntry = {
        id: entryId,
        participantId: target.id,
        participantName: displayName,
        delta: cleanDelta,
        previousScore,
        newScore,
        type: 'add',
        timestamp,
      };

      return {
        ...prev,
        participants: prev.participants.map((p) =>
          p.id === participantId ? { ...p, score: newScore } : p
        ),
        history: [...prev.history, historyEntry],
      };
    });

    setRecentlyUpdatedId(participantId);
    setEntryFeedback({
      id: entryId,
      participantName: expectedDisplayName,
      delta: cleanDelta,
      newScore: expectedNewScore,
    });
  };

  const handleUpdateScore = (participantId, targetScore) => {
    const cleanTarget = roundScore(targetScore);

    setGameState((prev) => {
      const target = prev.participants.find((p) => p.id === participantId);
      if (!target) return prev;

      const delta = roundScore(cleanTarget - target.score);
      if (delta === 0) return prev;

      const displayName = getParticipantLabel(target, prev.participants);
      const historyEntry = {
        id: generateId(),
        participantId: target.id,
        participantName: displayName,
        delta,
        previousScore: target.score,
        newScore: cleanTarget,
        type: 'edit',
        timestamp: new Date().toISOString(),
      };

      return {
        ...prev,
        participants: prev.participants.map((p) =>
          p.id === participantId ? { ...p, score: cleanTarget } : p
        ),
        history: [...prev.history, historyEntry],
      };
    });

    setRecentlyUpdatedId(participantId);
  };

  const handleUndoLatest = () => {
    setGameState((prev) => {
      if (prev.history.length === 0) return prev;
      const nextHistory = prev.history.slice(0, -1);
      const reconciled = reconcileState(prev.participants, nextHistory);
      return {
        ...prev,
        participants: reconciled.participants,
        history: reconciled.history,
      };
    });
    setEntryFeedback(null);
  };

  const handleRemoveHistoryEntry = (entryId) => {
    setGameState((prev) => {
      const nextHistory = prev.history.filter((entry) => entry.id !== entryId);
      const reconciled = reconcileState(prev.participants, nextHistory);
      return {
        ...prev,
        participants: reconciled.participants,
        history: reconciled.history,
      };
    });
    setEntryFeedback(null);
  };

  const handleRequestRemoveParticipant = (participant) => {
    const isTeams = gameState.mode === 'teams';
    setConfirmDialog({
      isOpen: true,
      title: t('confirmRemoveTitle', { name: participant.name }),
      message: isTeams
        ? t('confirmRemoveMsgTeams')
        : t('confirmRemoveMsgIndividual'),
      confirmLabel: isTeams
        ? t('confirmRemoveTeamBtn')
        : t('confirmRemovePlayerBtn'),
      variant: 'danger',
      onConfirm: () => {
        setGameState((prev) => {
          const remainingParticipants = prev.participants.filter(
            (p) => p.id !== participant.id
          );
          const remainingHistory = prev.history.filter(
            (h) => h.participantId !== participant.id
          );
          const reconciled = reconcileState(
            remainingParticipants,
            remainingHistory
          );
          return {
            ...prev,
            participants: reconciled.participants,
            history: reconciled.history,
            selectedParticipantId:
              prev.selectedParticipantId === participant.id
                ? remainingParticipants[0]?.id || ''
                : prev.selectedParticipantId,
          };
        });
        setEntryFeedback(null);
        closeConfirm();
      },
    });
  };

  const handleRequestResetScores = () => {
    setConfirmDialog({
      isOpen: true,
      title: t('confirmResetTitle'),
      message: t('confirmResetMsg'),
      confirmLabel: t('confirmResetBtn'),
      variant: 'danger',
      onConfirm: () => {
        setGameState((prev) => ({
          ...prev,
          participants: prev.participants.map((p) => ({ ...p, score: 0 })),
          history: [],
        }));
        setEntryFeedback(null);
        closeConfirm();
      },
    });
  };

  const handleRequestNewGame = () => {
    setConfirmDialog({
      isOpen: true,
      title: t('confirmNewGameTitle'),
      message: t('confirmNewGameMsg'),
      confirmLabel: t('confirmNewGameBtn'),
      variant: 'primary',
      onConfirm: () => {
        setGameState((prev) => ({
          ...prev,
          screen: 'setup',
          participants: prev.participants.map((p) => ({ ...p, score: 0 })),
          history: [],
        }));
        setEntryFeedback(null);
        closeConfirm();
      },
    });
  };

  const handleRequestClearEverything = () => {
    setConfirmDialog({
      isOpen: true,
      title: t('confirmClearAllTitle'),
      message: t('confirmClearAllMsg'),
      confirmLabel: t('confirmClearAllBtn'),
      variant: 'danger',
      onConfirm: () => {
        clearGameState();
        setGameState(DEFAULT_GAME_STATE);
        setEntryFeedback(null);
        closeConfirm();
      },
    });
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar-inner">
          <a
            href="#top"
            className="brand-wordmark"
            onClick={(e) => e.preventDefault()}
          >
            {t('appTitle')}
          </a>

          <div className="top-bar-action">
            <div className="lang-switcher" role="group" aria-label={t('langSwitchLabel')}>
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'ar' ? 'is-active' : ''}`}
                onClick={() => setLang('ar')}
                aria-pressed={lang === 'ar'}
              >
                العربية
              </button>
            </div>

            {gameState.screen === 'playing' && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleRequestNewGame}
              >
                <PlusIcon size={15} />
                <span>{t('newGame')}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="main-content" id="top">
        {gameState.screen === 'setup' ? (
          <GameSetup
            mode={gameState.mode}
            gameTitle={gameState.gameTitle}
            allowDecimals={gameState.allowDecimals}
            participants={gameState.participants}
            onChangeMode={handleChangeMode}
            onChangeGameTitle={handleChangeGameTitle}
            onToggleDecimals={handleToggleDecimals}
            onAddParticipant={handleAddParticipantSetup}
            onRenameParticipant={handleRenameParticipant}
            onRemoveParticipant={handleRemoveParticipantSetup}
            onClearParticipants={handleClearSetupList}
            onStartGame={handleStartGame}
          />
        ) : (
          <div className="game-layout">
            <Scoreboard
              mode={gameState.mode}
              gameTitle={gameState.gameTitle}
              allowDecimals={gameState.allowDecimals}
              rankedParticipants={rankedParticipants}
              allParticipants={gameState.participants}
              history={gameState.history}
              selectedParticipantId={gameState.selectedParticipantId}
              recentlyUpdatedId={recentlyUpdatedId}
              entryFeedback={entryFeedback}
              onSelectParticipant={handleSelectParticipant}
              onAddScore={handleAddScore}
              onUpdateScore={handleUpdateScore}
              onRenameParticipant={handleRenameParticipant}
              onRequestRemoveParticipant={handleRequestRemoveParticipant}
              onAddParticipantInGame={handleAddParticipantInGame}
              onNewGame={handleRequestNewGame}
            />

            <div className="sidebar-column">
              <ScoreHistory
                history={gameState.history}
                onUndoLatest={handleUndoLatest}
                onRemoveEntry={handleRemoveHistoryEntry}
              />

              <section className="controls-panel" aria-label={t('gameControlsTitle')}>
                <h2 className="section-heading">{t('gameControlsTitle')}</h2>
                <div className="controls-grid">
                  <button
                    type="button"
                    className="btn btn-secondary control-btn"
                    onClick={handleUndoLatest}
                    disabled={gameState.history.length === 0}
                  >
                    <UndoIcon size={15} />
                    <span>{t('undoLastScore')}</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary control-btn"
                    onClick={handleRequestResetScores}
                    disabled={
                      gameState.participants.length === 0 ||
                      (gameState.history.length === 0 &&
                        gameState.participants.every((p) => p.score === 0))
                    }
                  >
                    <ResetIcon size={15} />
                    <span>{t('resetScoresToZero')}</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary control-btn"
                    onClick={handleRequestNewGame}
                  >
                    <PlusIcon size={15} />
                    <span>{t('startNewGame')}</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-danger-outline control-btn"
                    onClick={handleRequestClearEverything}
                  >
                    <TrashIcon size={15} />
                    <span>{t('clearEverything')}</span>
                  </button>
                </div>
              </section>
            </div>
          </div>
        )}
      </main>

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        confirmLabel={confirmDialog.confirmLabel}
        variant={confirmDialog.variant}
        onConfirm={confirmDialog.onConfirm}
        onCancel={closeConfirm}
      />
    </div>
  );
}
