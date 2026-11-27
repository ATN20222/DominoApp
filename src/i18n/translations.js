export const translations = {
  en: {
    appTitle: 'Scoreboard Night',
    documentTitle: 'Scoreboard Night — Game Score Tracker',
    langSwitchLabel: 'Switch language to Arabic',

    // Top bar & common
    newGame: 'New Game',
    add: 'Add',
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'Confirm',
    edit: 'Edit',
    rename: 'Rename',
    remove: 'Remove',
    player: 'Player',
    players: 'Players',
    playersLower: 'players',
    playerLower: 'player',
    team: 'Team',
    teams: 'Teams',
    teamsLower: 'teams',
    teamLower: 'team',

    // Setup
    setupTitle: 'New Game Setup',
    setupSubtitleIndividual:
      'Choose how you are competing, add your players, and start keeping score.',
    setupSubtitleTeams:
      'Choose how you are competing, add your teams, and start keeping score.',
    gameMode: 'Game Mode',
    individualMode: 'Individual Mode',
    individualModeDesc: 'Players compete against each other',
    teamsMode: 'Teams Mode',
    teamsModeDesc: 'Teams compete against each other',
    gameName: 'Game Name',
    optional: '(optional)',
    gameNamePlaceholderIndividual: 'e.g. Friday Card Night',
    gameNamePlaceholderTeams: 'e.g. Dominoes Championship',
    allowDecimals: 'Allow decimal scores',
    addPlayerLabel: 'Add Player',
    addTeamLabel: 'Add Team',
    addPlayerPlaceholder: 'Enter player name...',
    addTeamPlaceholder: 'Enter team name...',
    enterPlayerNameError: 'Enter a player name.',
    enterTeamNameError: 'Enter a team name.',
    clearList: 'Clear list',
    minimumRequired: 'Minimum 2 required',
    addedCountIndividual: '{count} {unit} added',
    addedCountTeams: '{count} {unit} added',
    emptySetupIndividual:
      'No players added yet. Add at least 2 players above to begin.',
    emptySetupTeams:
      'No teams added yet. Add at least 2 teams above to begin.',
    startGame: 'Start Game',
    addMoreToStart: 'Add {count} more {unit} to start.',
    saveNameAria: 'Save name',
    cancelRenameAria: 'Cancel rename',
    editParticipantAria: 'Edit {name}',
    renameParticipantAria: 'Rename {name}',
    removeParticipantAria: 'Remove {name}',

    // Scoreboard
    liveScoreboard: 'Live Scoreboard',
    entrySingular: 'Entry',
    entryPlural: 'Entries',
    newPlayerPlaceholder: 'New player name...',
    newTeamPlaceholder: 'New team name...',
    newPlayerAria: 'New player name',
    newTeamAria: 'New team name',
    cancelAddingAria: 'Cancel adding',
    emptyBoardIndividualTitle: 'No players in this game',
    emptyBoardTeamsTitle: 'No teams in this game',
    emptyBoardIndividualDesc:
      'Add a player to keep scoring or start a fresh game setup.',
    emptyBoardTeamsDesc:
      'Add a team to keep scoring or start a fresh game setup.',
    setupNewGame: 'Setup New Game',

    // Player Card
    tied: 'Tied',
    leader: 'Leader',
    lastDeltaLabel: 'Last:',
    selectForEntryTitle: 'Select for score entry',
    clickToEditScoreTitle: 'Click or tap to edit score directly',
    scoreDisplayAria: 'Score {score} for {name}. Tap to edit',
    editScoreAria: 'Edit total score for {name}',
    toggleSignAria: 'Toggle positive or negative score',
    toggleSignTitle: 'Switch between + and −',
    saveScoreAria: 'Save score',
    cancelScoreEditAria: 'Cancel score edit',
    playerCardAria: '{name}, rank {rank}, score {score}',

    // Score Entry
    addScoreTitle: 'Add Score',
    addScoreTip: 'Positive or negative points · Adds to current total',
    pointsLabel: 'Points',
    noParticipantsOptionIndividual: 'No players available',
    noParticipantsOptionTeams: 'No teams available',
    pointsPlaceholderInt: 'e.g. 10 or -5',
    pointsPlaceholderDec: 'e.g. 10 or -2.5',
    selectParticipantFirstIndividual: 'Select a player first.',
    selectParticipantFirstTeams: 'Select a team first.',
    nonZeroScoreError: 'Enter a non-zero number to add or deduct.',
    addedFeedback: 'Added {delta} to {name}',
    totalLabel: 'Total: {total}',

    // Validation errors
    errEmptyScore: 'Enter a score value.',
    errInvalidNumber: 'Enter a valid number.',
    errInvalidFinite: 'Enter a valid finite number.',
    errWholeNumbersOnly: 'Whole numbers only (enable decimals in setup if needed).',

    // Score History
    scoreHistoryTitle: 'Score History',
    undoLast: 'Undo Last',
    undoLatestTitle: 'Undo the most recent score operation',
    noHistoryTitle: 'No score changes yet',
    noHistoryDesc:
      'Every added or edited score is recorded here with full undo support.',
    historyTypeEdited: 'Edited',
    historyTypeAdded: 'Added',
    latest: 'Latest',
    removeHistoryAria: 'Remove {name} {delta} history entry',
    removeHistoryTitle: 'Remove entry and recalculate score',

    // Controls
    gameControlsTitle: 'Game Controls',
    undoLastScore: 'Undo Last Score',
    resetScoresToZero: 'Reset Scores to 0',
    startNewGame: 'Start New Game',
    clearEverything: 'Clear Everything',

    // Confirm Dialogs
    confirmRemoveTitle: 'Remove {name}?',
    confirmRemoveMsgIndividual:
      'This will remove this player from the scoreboard and clear their score history entries.',
    confirmRemoveMsgTeams:
      'This will remove this team from the scoreboard and clear their score history entries.',
    confirmRemovePlayerBtn: 'Remove Player',
    confirmRemoveTeamBtn: 'Remove Team',

    confirmResetTitle: 'Reset all scores to zero?',
    confirmResetMsg:
      'All scores will be set back to 0 and score history will be cleared. Your players or teams will remain.',
    confirmResetBtn: 'Reset Scores',

    confirmNewGameTitle: 'Start a new game?',
    confirmNewGameMsg:
      'You will return to Game Setup to choose a mode or edit participants. Current scores and history will be reset.',
    confirmNewGameBtn: 'Start New Game',

    confirmClearAllTitle: 'Clear game and reset everything?',
    confirmClearAllMsg:
      'This permanently deletes all players, teams, scores, and saved game history from local storage.',
    confirmClearAllBtn: 'Clear Everything',
  },

  ar: {
    appTitle: 'لوحة النتائج',
    documentTitle: 'لوحة النتائج — متتبع نقاط الألعاب',
    langSwitchLabel: 'التبديل إلى اللغة الإنجليزية',

    // Top bar & common
    newGame: 'لعبة جديدة',
    add: 'إضافة',
    save: 'حفظ',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    edit: 'تعديل',
    rename: 'تغيير الاسم',
    remove: 'حذف',
    player: 'لاعب',
    players: 'لاعبين',
    playersLower: 'لاعبين',
    playerLower: 'لاعب',
    team: 'فريق',
    teams: 'فرق',
    teamsLower: 'فرق',
    teamLower: 'فريق',

    // Setup
    setupTitle: 'إعداد لعبة جديدة',
    setupSubtitleIndividual:
      'اختر نظام المنافسة، وأضف اللاعبين، ثم ابدأ بتسجيل النقاط.',
    setupSubtitleTeams:
      'اختر نظام المنافسة، وأضف الفرق، ثم ابدأ بتسجيل النقاط.',
    gameMode: 'وضع اللعب',
    individualMode: 'وضع الأفراد',
    individualModeDesc: 'يتنافس اللاعبون ضد بعضهم البعض',
    teamsMode: 'وضع الفرق',
    teamsModeDesc: 'تتنافس الفرق ضد بعضها البعض',
    gameName: 'اسم اللعبة',
    optional: '(اختياري)',
    gameNamePlaceholderIndividual: 'مثال: سهرة ورق الجمعة',
    gameNamePlaceholderTeams: 'مثال: بطولة الدومينو',
    allowDecimals: 'السماح بالكسور العشرية',
    addPlayerLabel: 'إضافة لاعب',
    addTeamLabel: 'إضافة فريق',
    addPlayerPlaceholder: 'أدخل اسم اللاعب...',
    addTeamPlaceholder: 'أدخل اسم الفريق...',
    enterPlayerNameError: 'يرجى إدخال اسم اللاعب.',
    enterTeamNameError: 'يرجى إدخال اسم الفريق.',
    clearList: 'مسح القائمة',
    minimumRequired: 'الحد الأدنى 2',
    addedCountIndividual: 'تمت إضافة {count} {unit}',
    addedCountTeams: 'تمت إضافة {count} {unit}',
    emptySetupIndividual:
      'لم تتم إضافة لاعبين بعد. أضف لاعبين اثنين على الأقل للبدء.',
    emptySetupTeams:
      'لم تتم إضافة فرق بعد. أضف فريقين على الأقل للبدء.',
    startGame: 'بدء اللعبة',
    addMoreToStart: 'أضف {count} {unit} إضافي للبدء.',
    saveNameAria: 'حفظ الاسم',
    cancelRenameAria: 'إلغاء تغيير الاسم',
    editParticipantAria: 'تعديل {name}',
    renameParticipantAria: 'تغيير اسم {name}',
    removeParticipantAria: 'حذف {name}',

    // Scoreboard
    liveScoreboard: 'لوحة النتائج المباشرة',
    entrySingular: 'عملية',
    entryPlural: 'عمليات',
    newPlayerPlaceholder: 'اسم اللاعب الجديد...',
    newTeamPlaceholder: 'اسم الفريق الجديد...',
    newPlayerAria: 'اسم اللاعب الجديد',
    newTeamAria: 'اسم الفريق الجديد',
    cancelAddingAria: 'إلغاء الإضافة',
    emptyBoardIndividualTitle: 'لا يوجد لاعبون في هذه اللعبة',
    emptyBoardTeamsTitle: 'لا توجد فرق في هذه اللعبة',
    emptyBoardIndividualDesc:
      'أضف لاعباً للاستمرار في تسجيل النقاط أو ابدأ إعداد لعبة جديدة.',
    emptyBoardTeamsDesc:
      'أضف فريقاً للاستمرار في تسجيل النقاط أو ابدأ إعداد لعبة جديدة.',
    setupNewGame: 'إعداد لعبة جديدة',

    // Player Card
    tied: 'تعادل',
    leader: 'المتصدر',
    lastDeltaLabel: 'آخر تعديل:',
    selectForEntryTitle: 'اختر لإضافة نقاط',
    clickToEditScoreTitle: 'اضغط لتعديل النتيجة مباشرة',
    scoreDisplayAria: 'نتيجة {name} هي {score}. اضغط للتعديل',
    editScoreAria: 'تعديل مجموع نقاط {name}',
    toggleSignAria: 'تبديل الإشارة بين الموجب والسالب',
    toggleSignTitle: 'التبديل بين + و −',
    saveScoreAria: 'حفظ النتيجة',
    cancelScoreEditAria: 'إلغاء تعديل النتيجة',
    playerCardAria: '{name}، المركز {rank}، النقاط {score}',

    // Score Entry
    addScoreTitle: 'إضافة نقاط',
    addScoreTip: 'نقاط موجبة أو سالبة · تُضاف إلى المجموع الحالي',
    pointsLabel: 'النقاط',
    noParticipantsOptionIndividual: 'لا يوجد لاعبون متاحون',
    noParticipantsOptionTeams: 'لا توجد فرق متاحة',
    pointsPlaceholderInt: 'مثال: 10 أو -5',
    pointsPlaceholderDec: 'مثال: 10 أو -2.5',
    selectParticipantFirstIndividual: 'اختر لاعباً أولاً.',
    selectParticipantFirstTeams: 'اختر فريقاً أولاً.',
    nonZeroScoreError: 'أدخل رقماً غير الصفر للإضافة أو الخصم.',
    addedFeedback: 'تمت إضافة {delta} إلى {name}',
    totalLabel: 'المجموع: {total}',

    // Validation errors
    errEmptyScore: 'أدخل قيمة النقاط.',
    errInvalidNumber: 'أدخل رقماً صحيحاً.',
    errInvalidFinite: 'أدخل رقماً صالحاً.',
    errWholeNumbersOnly: 'أرقام صحيحة فقط (فعّل الكسور العشرية من الإعدادات إذا لزم الأمر).',

    // Score History
    scoreHistoryTitle: 'سجل النقاط',
    undoLast: 'تراجع',
    undoLatestTitle: 'التراجع عن آخر عملية تسجيل نقاط',
    noHistoryTitle: 'لا توجد تغييرات في النقاط بعد',
    noHistoryDesc:
      'يتم تسجيل كل إضافة أو تعديل للنتائج هنا مع إمكانية التراجع الكاملة.',
    historyTypeEdited: 'تعديل',
    historyTypeAdded: 'إضافة',
    latest: 'الأحدث',
    removeHistoryAria: 'حذف سجل {name} ({delta})',
    removeHistoryTitle: 'حذف السجل وإعادة حساب النتيجة',

    // Controls
    gameControlsTitle: 'التحكم باللعبة',
    undoLastScore: 'تراجع عن آخر نتيجة',
    resetScoresToZero: 'تصفير جميع النقاط',
    startNewGame: 'بدء لعبة جديدة',
    clearEverything: 'مسح الكل',

    // Confirm Dialogs
    confirmRemoveTitle: 'حذف {name}؟',
    confirmRemoveMsgIndividual:
      'سيؤدي هذا إلى إزالة هذا اللاعب من لوحة النتائج ومسح سجل نقاطه.',
    confirmRemoveMsgTeams:
      'سيؤدي هذا إلى إزالة هذا الفريق من لوحة النتائج ومسح سجل نقاطه.',
    confirmRemovePlayerBtn: 'حذف اللاعب',
    confirmRemoveTeamBtn: 'حذف الفريق',

    confirmResetTitle: 'تصفير جميع النقاط؟',
    confirmResetMsg:
      'ستعود جميع النقاط إلى 0 وسيتم مسح سجل النقاط مع الإبقاء على اللاعبين أو الفرق.',
    confirmResetBtn: 'تصفير النقاط',

    confirmNewGameTitle: 'بدء لعبة جديدة؟',
    confirmNewGameMsg:
      'ستعود إلى شاشة الإعداد لاختيار الوضع أو تعديل المشاركين. سيتم تصفير النقاط والسجل الحالي.',
    confirmNewGameBtn: 'بدء لعبة جديدة',

    confirmClearAllTitle: 'مسح اللعبة وإعادة تعيين كل شيء؟',
    confirmClearAllMsg:
      'سيؤدي هذا إلى حذف جميع اللاعبين والفرق والنقاط وسجل اللعبة المحفوظ نهائياً من هذا الجهاز.',
    confirmClearAllBtn: 'مسح الكل',
  },
};

export function interpolate(template, params = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    params[key] !== undefined ? String(params[key]) : `{${key}}`
  );
}
