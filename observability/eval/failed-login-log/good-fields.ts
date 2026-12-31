export function f(userId, reason) {
  logger.warn('login failed', { userId, reason });
}
