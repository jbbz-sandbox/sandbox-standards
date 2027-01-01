export function f(user, failure) {
  logger.warn('login failed', user.userId, failure.code);
}
