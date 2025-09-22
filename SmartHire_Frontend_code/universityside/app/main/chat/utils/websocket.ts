export const createWebSocket = (): WebSocket => {
    const ws = new WebSocket(`ws://localhost:8009/api/v1/chat/ws/send`);
    // ws.onopen = () => console.log("WebSocket connected for:", username);
    // ws.onclose = () => console.log("WebSocket disconnected for:", username);
    ws.onerror = (error) => console.error("WebSocket error:", error);
    return ws;
  };
  