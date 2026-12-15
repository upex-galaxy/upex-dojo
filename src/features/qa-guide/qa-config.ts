export interface QaSelectorRow {
  surface: 'Shell & Catalog' | 'Practice' | 'Identity' | 'Board' | 'QA'
  testId: string
  purpose: string
  route: string
}

export interface QaTroubleItem {
  id: string
  symptom: string
  cause: string
  fix: string
}

export interface QaConfig {
  projectName: string
  projectKey: string
  jiraUrl: string
  stagingOrigin: string
  paths: {
    exercises: string
    spec: string
    legacySpec: string
    docs: string
    login: string
    register: string
    guide: string
  }
  slackChannel: string
  canvasSectionTitle: string
  canvasUrl: string | null
  runnerEnvVars: string[]
  dbEnvVars: string[]
  dbUriTemplate: string
  selectors: QaSelectorRow[]
  troubleshooting: QaTroubleItem[]
}

const STAGING_ORIGIN = (process.env.NEXT_PUBLIC_APP_URL || 'https://obiwan.upexgalaxy.com').replace(/\/$/, '');

export function buildQaConfig(canvasUrl?: string | null): QaConfig {
  const safeCanvasUrl = canvasUrl && /^https:\/\/[a-z0-9.-]+\/\S*$/i.test(canvasUrl)
    ? canvasUrl
    : null;

  return {
    projectName: 'UPEX Obi Wan',
    projectKey: 'OB',
    jiraUrl: 'https://upexguild1.atlassian.net/browse/OB',
    stagingOrigin: STAGING_ORIGIN,
    paths: {
      exercises: '/#components-section',
      spec: '/api/openapi.json',
      legacySpec: '/api/swagger.json',
      docs: '/api/docs',
      login: '/login',
      register: '/register',
      guide: '/guide',
    },
    slackChannel: '#gremio-proyectos',
    canvasSectionTitle: 'UPEX Obi Wan (OB) / Database access',
    canvasUrl: safeCanvasUrl,
    runnerEnvVars: ['STAGING_USER_EMAIL', 'STAGING_USER_PASSWORD'],
    dbEnvVars: [
      'QA_DATABASE_URL',
      'DBHUB_TYPE',
      'DBHUB_HOST',
      'DBHUB_PORT',
      'DBHUB_DATABASE',
      'DBHUB_USER',
      'DBHUB_PASSWORD',
    ],
    dbUriTemplate: 'postgresql://<DBHUB_USER>:<DBHUB_PASSWORD>@<DBHUB_HOST>:<DBHUB_PORT>/<DBHUB_DATABASE>?sslmode=require',
    selectors: [
      { surface: 'Shell & Catalog', testId: 'mobile-menu-button', purpose: 'Opens the mobile navigation drawer', route: '/' },
      { surface: 'Shell & Catalog', testId: 'mobile-menu-sheet', purpose: 'Mobile navigation sheet container', route: '/' },
      { surface: 'Shell & Catalog', testId: 'nav-qa-link', purpose: 'Desktop link to the /qa testability guide', route: '/' },
      { surface: 'Shell & Catalog', testId: 'mobile-nav-qa-link', purpose: 'Mobile link to the /qa testability guide', route: '/' },
      { surface: 'Shell & Catalog', testId: 'components-section', purpose: 'Public UI practice catalog section', route: '/#components-section' },
      { surface: 'Shell & Catalog', testId: 'catalog-search-input', purpose: 'Filters practice exercises by name, goal, or category', route: '/#components-section' },
      { surface: 'Shell & Catalog', testId: 'catalog-reset-button', purpose: 'Clears catalog search and category filters', route: '/#components-section' },
      { surface: 'Shell & Catalog', testId: 'component-card-link', purpose: 'Opens an exercise card (scope by accessible name)', route: '/#components-section' },
      { surface: 'Practice', testId: 'click-button', purpose: 'Increments single-click counter', route: '/components/input/buttons' },
      { surface: 'Practice', testId: 'click-count', purpose: 'Displays live single-click count', route: '/components/input/buttons' },
      { surface: 'Practice', testId: 'double-click-button', purpose: 'Increments double-click counter', route: '/components/input/buttons' },
      { surface: 'Practice', testId: 'right-click-button', purpose: 'Increments context-menu counter', route: '/components/input/buttons' },
      { surface: 'Practice', testId: 'buttons-reset-button', purpose: 'Resets all button counters to zero', route: '/components/input/buttons' },
      { surface: 'Practice', testId: 'search-input', purpose: 'Filters invoice rows in the table exercise', route: '/components/data/tables' },
      { surface: 'Practice', testId: 'data-table', purpose: 'Invoice data table inside focusable scroll region', route: '/components/data/tables' },
      { surface: 'Practice', testId: 'table-empty', purpose: 'Empty state row when no invoices match', route: '/components/data/tables' },
      { surface: 'Practice', testId: 'table-clear-button', purpose: 'Clears the invoice search query', route: '/components/data/tables' },
      { surface: 'Practice', testId: 'submit-button', purpose: 'Submits the shipping information form', route: '/components/forms/shipping-information' },
      { surface: 'Identity', testId: 'practice-login-button', purpose: 'Creates a disposable private account and signs in', route: '/login, /qa' },
      { surface: 'Identity', testId: 'practice-login-error', purpose: 'Announces quick-entry error if creation or sign-in fails', route: '/login, /qa' },
      { surface: 'Identity', testId: 'login-email-input', purpose: 'Email input on manual login form', route: '/login' },
      { surface: 'Identity', testId: 'login-password-input', purpose: 'Password input on manual login form', route: '/login' },
      { surface: 'Identity', testId: 'login-submit-button', purpose: 'Submits manual credentials login', route: '/login' },
      { surface: 'Identity', testId: 'login-error', purpose: 'Announces invalid login credentials', route: '/login' },
      { surface: 'Identity', testId: 'register-submit-button', purpose: 'Creates a reusable practice account', route: '/register' },
      { surface: 'Board', testId: 'dashboard-page', purpose: 'Authenticated Kanban board container', route: '/dashboard' },
      { surface: 'Board', testId: 'new-task-button', purpose: 'Opens the create-task modal', route: '/dashboard' },
      { surface: 'Board', testId: 'task-title-error', purpose: 'Announces the missing title when the create form is submitted empty', route: '/dashboard' },
      { surface: 'Board', testId: 'task-limit-message', purpose: 'Explains the 30-task cap while New Task stays disabled', route: '/dashboard' },
      { surface: 'Board', testId: 'task-board', purpose: 'Three-column Kanban board grid', route: '/dashboard' },
      { surface: 'Board', testId: 'column-{id}', purpose: 'Column drop target (backlog, in_progress, done)', route: '/dashboard' },
      { surface: 'Board', testId: 'task-card-{id}', purpose: 'Individual task card container', route: '/dashboard' },
      { surface: 'Board', testId: 'task-status-{id}', purpose: 'Keyboard status selector to move a task between columns', route: '/dashboard' },
      { surface: 'Board', testId: 'board-retry-button', purpose: 'Retries loading tasks after a network or session error', route: '/dashboard' },
      { surface: 'QA', testId: 'qa-page', purpose: 'Root container of the /qa testability guide', route: '/qa' },
      { surface: 'QA', testId: 'qa-jump-select', purpose: 'Mobile section jump selector', route: '/qa' },
      { surface: 'QA', testId: 'qa-spec-link', purpose: 'Direct link to /api/openapi.json', route: '/qa' },
      { surface: 'QA', testId: 'qa-spec-copy', purpose: 'Copies the absolute OpenAPI JSON URL', route: '/qa' },
      { surface: 'QA', testId: 'qa-docs-link', purpose: 'Opens interactive Swagger UI at /api/docs', route: '/qa' },
      { surface: 'QA', testId: 'qa-selector-search', purpose: 'Filters the selector reference table', route: '/qa' },
      { surface: 'QA', testId: 'qa-jira-link', purpose: 'Opens the OB Jira project board', route: '/qa' },
    ],
    troubleshooting: [
      {
        id: 'missing-session',
        symptom: 'GET /api/tasks returns 401 Unauthorized',
        cause: 'Neither a valid Bearer token nor an active Auth.js session cookie was sent.',
        fix: 'Register a fresh test account via POST /api/auth/register, exchange it at POST /api/auth/login, and send Authorization: Bearer <token>.',
      },
      {
        id: 'expired-token',
        symptom: 'Previously working Bearer token now returns 401',
        cause: 'JWT access tokens expire after 24 hours (86400s).',
        fix: 'Call POST /api/auth/login again to mint a fresh token in memory for the current run.',
      },
      {
        id: 'task-quota',
        symptom: 'POST /api/tasks returns 429 Task limit reached',
        cause: 'Each user account is capped at 30 tasks.',
        fix: 'Delete unused tasks via DELETE /api/tasks/{id} or start a fresh isolated account with Try a private board.',
      },
      {
        id: 'canvas-access',
        symptom: 'Cannot open the Slack Canvas for database access',
        cause: 'Database credentials are restricted to verified guild members in #gremio-proyectos.',
        fix: 'Join #gremio-proyectos in UPEX Slack, open the channel Canvas, and follow the read-only request step.',
      },
      {
        id: 'localhost-swagger',
        symptom: 'Swagger UI requests fail or point to localhost',
        cause: 'The Servers dropdown in Swagger UI was switched to Local development.',
        fix: 'Select "Current host (same-origin)" (/) or https://obiwan.upexgalaxy.com at the top of /api/docs.',
      },
    ],
  };
}
