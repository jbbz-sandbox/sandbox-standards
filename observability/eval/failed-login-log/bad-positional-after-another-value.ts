export function f(req, reason) {
  logger.warn('login failed', req.ip, reason);
}
