import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:8000"

const socket = io(SOCKET_URL,{
  reconnectionAttempts:5,
  transports:["websocket"],

})

export default socket;