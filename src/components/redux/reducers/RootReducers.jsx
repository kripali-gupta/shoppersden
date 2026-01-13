import { combineSlices,combineReducers } from "@reduxjs/toolkit";
import productReducer from "./ProductReducers";
import registerReducer from "./registerReducers";
import loginReducer from "./loginReducers";

const rootReducer= combineReducers({
    productState:productReducer,
    registerState:registerReducer,
    loginState:loginReducer
})

export default rootReducer