import { create } from "zustand"

export const useSystemData = create(set=>({
    device:"mobile",
    currentPage:"chat",
    setCurrentPage:(page)=>{set({currentPage:page})},
    setDevice:(device)=>{set({device})},
}))