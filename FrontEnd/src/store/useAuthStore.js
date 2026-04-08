import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";


export const useAuthStore = create((set) => ({
    authUser: null,
    isSigningUp: false,
    isLogginIn: false,
    isUpdatingProfile: false,
    isCheckingAuth: true,
    checkAuth: async () => {
        try {
            const responce = await axiosInstance.get("/auth/check-auth");
            set({ authUser: responce.data })
        } catch (error) {
            set({ authUser: null })
            console.log("error in checkAuth fn in store, ERROR: ", error.message);
        }
        finally {
            set({ isCheckingAuth: false })
        }
    },
    signup: async (data) => {
        try {
            console.log(data);
            const res = await axiosInstance.post("/auth/signup", data);
            set({ authUser: res.data })
            if (authUser) toast.success("Account Created Successfully")
        }
        catch (error) {
            console.log("Error in signup Zunstand state ", error);
            toast.error("Something went wrong")
        }
    },
    login: async (data) => {
        try {
            console.log(data);
            const res = await axiosInstance.post("/auth/login", data);
            console.log("res is",res);
            set({authUser: res.data})
            toast.success("Login Success")
        }
        catch (error) {
            console.log("Error in Login Zunstand state ", error);
            toast.error("Something went wrong")
        }
    },

    logout: async () => {
        try {
            await axiosInstance.post("/auth/logout");
            set({ authUser: null })
            toast.success("Logged out Successfully")
        } catch (error) {
            console.log("error in logout handler", error.responce.data.message);
        }
    }

}))