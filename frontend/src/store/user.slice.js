import {createSlice} from "@reduxjs/toolkit"
const userSlice = createSlice({
    name: "user",
    initialState: {
        authUser: null,
        otherUsers: null,
        setlectedUser: null,
        searchedUser: null,
        onlineUsers: null,
    },
    reducers: {
        setAuthUser: (state, action) => {
            state.authUser = action.payload
        },
        setOhterUsers: (state, action) => {
            state.otherUsers = action.payload
        },
        setSelectedUser: (state, action) => {
            state.setlectedUser = action.payload
        },
        setSearchedUser: (state, action) => {
            state.searchedUser = action.payload
        },
        setOnlineUsers: (state, action) => {
            state.onlineUsers = action.payload
        }
    }
})

export const {setAuthUser, setOhterUsers, setSelectedUser, setSearchedUser, setOnlineUsers} = userSlice.actions;
export default userSlice.reducer;