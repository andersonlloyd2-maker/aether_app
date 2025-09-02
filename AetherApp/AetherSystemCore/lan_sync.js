
export function broadcastStatus(socketName = "AETHER") {
  const bc = new BroadcastChannel(socketName);
  bc.postMessage({ type: "status", status: "Aether online", timestamp: Date.now() });
}

export function listenForPeers(socketName = "AETHER", onMessage) {
  const bc = new BroadcastChannel(socketName);
  bc.onmessage = (e) => {
    if (onMessage) onMessage(e.data);
  };
}
