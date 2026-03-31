// import { createStore } from "redux";
import { configureStore } from "@reduxjs/toolkit";
// import reducer from "./reducer";
import newReducer  from "./reducer";

// const store = createStore(reducer)
const store = configureStore({
    reducer: {
        new1: newReducer
    }
})


export default store