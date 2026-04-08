import { io } from "socket.io-client";

export function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
export const getSocket = () => {
  const socket = io("http://localhost:5001", {
    auth: { userId: authUser._id }
  });
  return socket;
}