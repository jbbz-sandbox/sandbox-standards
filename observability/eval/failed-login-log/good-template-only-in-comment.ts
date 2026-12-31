// not `${userId}`
function f(userId, reason) { this.logger.warn('login failed', { userId, reason }); }
