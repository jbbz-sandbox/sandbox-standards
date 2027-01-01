export function f(userId, reason) {
  logger.warn('login failed for ' + userId + ': ' + reason);
}
