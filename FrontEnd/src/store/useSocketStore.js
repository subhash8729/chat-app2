import { create } from "zustand";
import { io } from "socket.io-client";
import { useAuthStore } from "./useAuthStore";

const useSocketStore = create((set, get) => ({
    socket: null,

    makeSocket: () => {
        try {
            const {authUser} = useAuthStore.getState()
            const { socket } = get();
            if (socket) return socket;
            const Socket = io("http://localhost:5001", {
                auth: { userId: authUser._id }
            })
            set({ socket: Socket })
            return Socket;
        } catch (error) {
            console.log("socket store/ makeSocket func. me dikkat", error.message);
        }
    },
    setSocket:(value)=>{
        set({socket:value})
    }

}))

export default useSocketStore;