import { ADD_PRODUCT_FAILURE, ADD_PRODUCT_REQUEST, ADD_PRODUCT_SUCCESS } from "../actions/productTypes";

const initialState = {
    products: [],
    loading: false,
    error: null
}

const productReducer = (state = initialState, action) => {
   
    switch (action.type) {

        case ADD_PRODUCT_REQUEST: return {
            ...state,  // copies products, loading, error, category
            loading: true,
            error: null
        }
        case ADD_PRODUCT_SUCCESS:
            return {
                ...state,  // copies products, loading, error, category
                loading: false,// overrides loading
                products: [...state.products, action.payload]// overrides product
            }
        case ADD_PRODUCT_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        default:
            return state;
    }
}

export default productReducer