import { io } from "socket.io-client";

const SOCKET_URL = "http://192.168.22.79:8000";

const socket = io(SOCKET_URL, {
  reconnectionAttempts: 5,
  transports: ["websocket"],
});

export default socket;
