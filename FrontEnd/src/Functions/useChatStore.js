import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const useContactData = create(
    immer((set) => ({
        user: [],

        // Add a new user object
        fillUserDetails: (newUser) => {
            set((state) => {
                const exists = state.user.some(user => user.username === newUser.username);
                if (!exists) {
                    state.user.push(newUser);
                }
            });
        },


        // Update username of a specific user by index or ID
        fillUsername: (index, username) => {
            set((state) => {
                if (state.user[index]) {
                    state.user[index].username = username;
                }
            });
        },

        // Update online status of a specific user
        fillUserStatus: (index, isOnline) => {
            set((state) => {
                if (state.user[index]) {
                    state.user[index].isOnline = isOnline;
                }
            });
        },
    }))
);

export default useContactData;