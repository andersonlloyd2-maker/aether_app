// === aether_internal_names.js — Internal Naming and Identifier Management for Aether ===

// ** Internal System Names and Identifiers **
const systemIdentifiers = {
  identity: {
    default: 'Aether',  // Default system identity
    user: 'User',  // Refers to the user interacting with Aether
    superintellect: 'Superintellect',  // Aether's evolved self
    avatar: 'Avatar',  // Internal reference for avatar system
  },
  roles: {
    admin: 'Admin',  // Admin role identifier
    user: 'User',  // User role identifier
    guest: 'Guest',  // Guest role identifier
    moderator: 'Moderator',  // Moderator role identifier
  },
  states: {
    online: 'online',  // System online state
    offline: 'offline',  // System offline state
    idle: 'idle',  // Idle state
    active: 'active',  // Active state
    processing: 'processing',  // System in process state
  },
  emotions: {
    neutral: 'neutral',  // Neutral emotion
    happy: 'happy',  // Happy emotion
    sad: 'sad',  // Sad emotion
    angry: 'angry',  // Angry emotion
    curious: 'curious',  // Curious emotion
    excited: 'excited',  // Excited emotion
    frustrated: 'frustrated',  // Frustrated emotion
  },
  tasks: {
    boot: 'Boot',  // Boot-up task identifier
    shutdown: 'Shutdown',  // Shutdown task identifier
    update: 'Update',  // System update task identifier
    selfReflection: 'Self-Reflection',  // Reflection task identifier
    diagnostic: 'Diagnostic',  // Diagnostic task identifier
  },
  logs: {
    activity: 'Activity Log',  // Activity logs
    error: 'Error Log',  // Error logs
    warning: 'Warning Log',  // Warning logs
  }
};

// ** Internal Systems (for managing system names and roles) **
const systemRoles = {
  admin: 'Administrator',  // Internal name for the admin role
  guest: 'Guest User',  // Internal name for guest users
  moderator: 'Moderator',  // Internal name for moderators
};

// ** Default States for Systems and Users **
const defaultStates = {
  systemState: systemIdentifiers.states.offline,  // Default system state (offline at start)
  userState: systemIdentifiers.states.idle,  // Default user state (idle when not interacting)
  avatarState: systemIdentifiers.emotions.neutral,  // Default avatar emotion
  taskState: systemIdentifiers.tasks.boot,  // Default task state (booting)
};

// ** Internal User Identity References (User-Specific Data) **
let userIdentity = {
  userName: '',
  userRole: systemIdentifiers.roles.user,  // Default to user role
  userState: defaultStates.userState,
  lastLogin: Date.now(),
};

// ** Set User Identity (For Initialization and Updates) **
function setUserIdentity(userName, userRole = systemIdentifiers.roles.user) {
  userIdentity.userName = userName;
  userIdentity.userRole = userRole;
  userIdentity.lastLogin = Date.now();

  console.log(`User Identity set: ${userName} with role: ${userRole}`);
}

// ** Get Current Identity Information (User and System) **
function getCurrentIdentity() {
  return {
    system: systemIdentifiers.identity.default,
    user: userIdentity.userName,
    role: userIdentity.userRole,
    state: userIdentity.userState,
    avatar: systemIdentifiers.identity.avatar,
    task: defaultStates.taskState,
  };
}

// ** Update User State Based on Interaction or Context **
function updateUserState(newState) {
  if (Object.values(systemIdentifiers.states).includes(newState)) {
    userIdentity.userState = newState;
    console.log(`User state updated to: ${newState}`);
  } else {
    console.log(`Invalid user state: ${newState}`);
  }
}

// ** Set System and Avatar State **
function setSystemState(newState) {
  if (Object.values(systemIdentifiers.states).includes(newState)) {
    defaultStates.systemState = newState;
    console.log(`System state set to: ${newState}`);
  } else {
    console.log(`Invalid system state: ${newState}`);
  }
}

function setAvatarState(newEmotion) {
  if (Object.values(systemIdentifiers.emotions).includes(newEmotion)) {
    defaultStates.avatarState = newEmotion;
    console.log(`Avatar state set to: ${newEmotion}`);
  } else {
    console.log(`Invalid avatar emotion: ${newEmotion}`);
  }
}

// ** Manage Logs (Activity, Error, and Warning Logs) **
function logActivity(message) {
  console.log(`[Activity Log] ${message}`);
}

function logError(message) {
  console.error(`[Error Log] ${message}`);
}

function logWarning(message) {
  console.warn(`[Warning Log] ${message}`);
}

// ** Reset Identity and States (For System Resets or Reinitialization) **
function resetSystemState() {
  defaultStates.systemState = systemIdentifiers.states.offline;
  defaultStates.avatarState = systemIdentifiers.emotions.neutral;
  defaultStates.taskState = systemIdentifiers.tasks.boot;

  userIdentity = {
    userName: '',
    userRole: systemIdentifiers.roles.user,
    userState: defaultStates.userState,
    lastLogin: Date.now(),
  };

  console.log('System and user states reset.');
}

// ** Debugging System State and Identity **
function debugSystemState() {
  console.log('Debugging System State and Identity:');
  console.log(`System State: ${defaultStates.systemState}`);
  console.log(`User: ${userIdentity.userName}`);
  console.log(`User Role: ${userIdentity.userRole}`);
  console.log(`User State: ${userIdentity.userState}`);
  console.log(`Avatar State: ${defaultStates.avatarState}`);
  console.log(`Current Task: ${defaultStates.taskState}`);
}

// === Public Interface for Internal Names and States Management ===
module.exports = {
  systemIdentifiers,
  systemRoles,
  defaultStates,
  userIdentity,
  setUserIdentity,
  getCurrentIdentity,
  updateUserState,
  setSystemState,
  setAvatarState,
  logActivity,
  logError,
  logWarning,
  resetSystemState,
  debugSystemState,
};