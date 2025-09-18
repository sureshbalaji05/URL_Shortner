export default function logEvent(type, message) {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  logs.push({ type, message, time: new Date().toISOString() });
  localStorage.setItem("logs", JSON.stringify(logs));
}
