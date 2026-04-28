// Sentry Error Monitoring Service
// This service initializes and configures Sentry for error tracking

const Sentry = require("@sentry/node");
const { ProfilingIntegration } = require("@sentry/profiling-node");

/**
 * Initialize Sentry for error monitoring
 * Call this at the top of your application (index.js)
 */
const initSentry = () => {
  if (process.env.SENTRY_DSN && process.env.NODE_ENV === 'production') {
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      environment: process.env.SENTRY_ENVIRONMENT || process.env.NODE_ENV,
      integrations: [
        new ProfilingIntegration(),
        // Add HTTP tracing to capture API performance
        new Sentry.Integrations.Http({ tracing: true }),
        // Express.js integration
        new Sentry.Integrations.Express(),
      ],
      tracesSampleRate: 0.1, // Capture 10% of transactions for performance monitoring
      profilesSampleRate: 0.1, // Profile 10% of sampled transactions
      beforeSend(event, hint) {
        // Filter out sensitive data
        if (event.request) {
          delete event.request.cookies;
          delete event.request.headers;
        }
        return event;
      },
    });
    
    console.log('✅ Sentry initialized for error monitoring');
  } else {
    console.log('⚠️  Sentry not initialized (missing DSN or not in production)');
  }
};

/**
 * Capture and report an error to Sentry
 * @param {Error} error - The error to capture
 * @param {Object} context - Additional context data
 */
const captureError = (error, context = {}) => {
  if (process.env.SENTRY_DSN) {
    Sentry.captureException(error, {
      extra: context,
      tags: {
        component: context.component || 'unknown',
      },
    });
  }
};

/**
 * Capture a message as an event
 * @param {string} message - The message to capture
 * @param {string} level - The severity level (info, warning, error)
 */
const captureMessage = (message, level = 'info') => {
  if (process.env.SENTRY_DSN) {
    Sentry.captureMessage(message, { level });
  }
};

/**
 * Set user context for better error tracking
 * @param {Object} user - User information
 */
const setUser = (user) => {
  if (process.env.SENTRY_DSN) {
    Sentry.setUser({
      id: user.id,
      email: user.email,
      username: user.name,
    });
  }
};

/**
 * Clear user context
 */
const clearUser = () => {
  if (process.env.SENTRY_DSN) {
    Sentry.setUser(null);
  }
};

/**
 * Add breadcrumb for better error context
 * @param {Object} breadcrumb - Breadcrumb data
 */
const addBreadcrumb = (breadcrumb) => {
  if (process.env.SENTRY_DSN) {
    Sentry.addBreadcrumb({
      category: breadcrumb.category || 'custom',
      message: breadcrumb.message,
      level: breadcrumb.level || 'info',
      data: breadcrumb.data,
    });
  }
};

/**
 * Express middleware for Sentry error handling
 */
const sentryErrorHandler = Sentry.Handlers.errorHandler();

/**
 * Express middleware for Sentry request handling
 */
const sentryRequestHandler = Sentry.Handlers.requestHandler();

module.exports = {
  initSentry,
  captureError,
  captureMessage,
  setUser,
  clearUser,
  addBreadcrumb,
  sentryErrorHandler,
  sentryRequestHandler,
};
