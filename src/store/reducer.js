// import { combineReducers } from "redux"
import { createSlice } from "@reduxjs/toolkit";

function reducer(state = [], action){
    let _arr = []
    switch(action.type){
        case 'add': 
        _arr.push(action.val)
        return [...state, _arr]
        default: return [...state]
    }

}

function reducer2(state = 0, action){
    switch (action.type){
        case 'del': 
        return state - action.val
        default:
        return state
    }
}

// export default combineReducers({
//      reducer,
//      reducer2
// })

export const newReducerSlice = createSlice({
    name: 'new1',
    initialState: 0,
    reducers:{
        add: (state)=>{
            return state + 1
        },
        decrement: (state)=>{
            return state - 1
        }
    }

})

export const { add, decrement } = newReducerSlice.actions
export default newReducerSlice.reducer
