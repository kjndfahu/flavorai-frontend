import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface User {
    id: string
    email: string
    username: string
    token?: string
}

interface AuthState {
    user: User | null
}

const initialState: AuthState = {
    user: localStorage.getItem("user")
        ? JSON.parse(localStorage.getItem("user")!)
        : null,
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess(state, action: PayloadAction<User>) {
            state.user = action.payload
            localStorage.setItem("user", JSON.stringify(action.payload))
        }
    },
})

export const { loginSuccess } = authSlice.actions
export default authSlice.reducer
