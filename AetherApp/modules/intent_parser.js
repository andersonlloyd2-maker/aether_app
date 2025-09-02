// intent_parser.js
export function parseIntent(input) {
  if (input.includes("remind")) return "scheduleReminder";
  if (input.includes("log")) return "logMemory";
  return "unknownIntent";
}

export function handleIntent(intent, log) {
  switch (intent) {
    case "scheduleReminder":
      log("[Intent] Reminder queued.");
      break;
    case "logMemory":
      log("[Intent] Memory log request noted.");
      break;
    default:
      log("[Intent] No clear directive found.");
  }
}