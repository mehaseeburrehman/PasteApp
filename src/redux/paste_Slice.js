import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-hot-toast'

const initialState = {
    pastes: localStorage.getItem("pastes")
        ? JSON.parse(localStorage.getItem("pastes"))
        : [],
}

export const pasteSlice = createSlice({
    name: 'paste',
    initialState,
    reducers: {
        addToPaste: (state, action) => {
            const newPaste = action.payload
            state.pastes.push(newPaste)
            localStorage.setItem("pastes", JSON.stringify(state.pastes))
            toast.success("Paste created successfully!")
        },
        updateToPaste: (state, action) => {
            const paste = action.payload;
            const index = state.pastes.findIndex((p) => p._id === paste._id);
            if (index >= 0) {
                state.pastes[index] = paste;
                localStorage.setItem("pastes", JSON.stringify(state.pastes))
                toast.success("Paste updated successfully!")
                return
            }
            toast.error("Failed to update paste!")
        },
        resetAllPastes: (state) => {
            state.pastes = [] 
            localStorage.removeItem("pastes");
            toast.success("All pastes removed successfully!");
        },
        removeFromPaste: (state, action) => {
            const pasteId = action.payload;
            console.log(pasteId);
            const index= state.pastes.findIndex((item) => item._id === pasteId);
            if(index >= 0){
                state.pastes.splice(index, 1);
                localStorage.setItem("pastes", JSON.stringify(state.pastes))
                toast.success("Paste removed successfully!")
            }
            else {
                toast.error("Failed to remove paste!")
            }
        },
    },
})

// Action creators are generated for each case reducer function
export const { addToPaste, updateToPaste, removeFromPaste } = pasteSlice.actions

export default pasteSlice.reducer