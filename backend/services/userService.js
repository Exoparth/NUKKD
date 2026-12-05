import User from '../models/User.js';

const ids = (list) => (list || []).map(String);

// People the viewer should not see: those they blocked and those who blocked
// them. Content from these users is left out of every list.
export const excludedUserIds = async (viewer) => {
  if (!viewer) {
    return [];
  }
  const blockedMe = await User.find({ blockedUsers: viewer._id }).select('_id').lean();
  return [...new Set([...ids(viewer.blockedUsers), ...blockedMe.map((u) => String(u._id))])];
};

export const isBlockedBetween = async (viewer, otherId) => {
  if (!viewer) {
    return false;
  }
  if (ids(viewer.blockedUsers).includes(String(otherId))) {
    return true;
  }
  return !!(await User.exists({ _id: otherId, blockedUsers: viewer._id }));
};

export const displayName = (user) => user?.fullName || 'Neighbour';

// The small author/seller/organiser card the app shows next to content.
export const userSummary = (user) =>
  user
    ? {
        id: String(user._id),
        displayName: displayName(user),
        avatarUri: user.profilePicUrl || null,
        localityId: user.showLocality === false ? null : user.localityId || null,
      }
    : null;

// Public profile, named the way the app's UserProfile model names things.
export const publicProfile = (user) => ({
  ...userSummary(user),
  bio: user.bio || '',
  publicDetails: user.publicDetails || '',
  interests: user.knownInterests ? user.knownInterests() : user.interests || [],
  visibility: user.visibility,
  connectionPreference: user.connectionPreference,
  showLocality: user.showLocality !== false,
  joinedAt: user.createdAt ? new Date(user.createdAt).getTime() : null,
});

export const sharedInterests = (viewer, other) => {
  if (!viewer || !other) {
    return [];
  }
  const mine = viewer.interests || [];
  return (other.interests || []).filter((id) => mine.includes(id));
};

// Adds `<key>` summaries for the user ids in `field` of each item, in one query.
// attachUsers(listings, 'sellerId', 'seller') -> each listing gets `seller`.
export const attachUsers = async (items, field, key) => {
  const wanted = [...new Set(items.map((item) => item[field]).filter(Boolean).map(String))];
  if (wanted.length === 0) {
    return items;
  }
  const users = await User.find({ _id: { $in: wanted } }).select('fullName profilePicUrl localityId showLocality').lean();
  const byId = new Map(users.map((u) => [String(u._id), userSummary(u)]));
  return items.map((item) => ({ ...item, [key]: byId.get(String(item[field])) || null }));
};
