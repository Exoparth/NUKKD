import Notification from '../models/Notification.js';
import User from '../models/User.js';

// Creates an in-app notification for `userId` unless they turned that kind
// off in Settings > Notifications. Never notifies people about their own actions.
// Failures are logged, not thrown: a missed notification must not fail the
// action that caused it.
export const notify = async (userId, { type, title, body = '', target = null }, actorId = null) => {
  if (!userId || (actorId && String(userId) === String(actorId))) {
    return null;
  }
  try {
    const recipient = await User.findById(userId).select('notificationPrefs blockedUsers').lean();
    if (!recipient || recipient.notificationPrefs?.[type] === false) {
      return null;
    }
    if (actorId && (recipient.blockedUsers || []).some((id) => String(id) === String(actorId))) {
      return null;
    }
    return await Notification.create({ userId, type, title, body: body.slice(0, 300), target });
  } catch (error) {
    console.error('Notification failed:', error.message);
    return null;
  }
};
