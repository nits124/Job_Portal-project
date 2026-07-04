import { createSlice } from "@reduxjs/toolkit";


const authSlice = createSlice({// feature name, property name, initial value, reducers
    name: "auth",
    initialState: {
        loading: false,
        user: null,
    },

    reducers: {
        // actions,functions that change the state
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setUser: (state, action) => {
            state.user = action.payload;
        }

    }
});


export const { setLoading, setUser } = authSlice.actions;// to export the actions to be used in components

export default authSlice.reducer;