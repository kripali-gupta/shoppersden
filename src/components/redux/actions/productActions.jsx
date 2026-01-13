import { ADD_PRODUCT_FAILURE, ADD_PRODUCT_REQUEST, ADD_PRODUCT_SUCCESS } from "./productTypes";
const api_url = import.meta.env.VITE_API_URL



const addProductRequest = (newProduct) => async (dispatch) => {


    // redux-thunk uses middleware inercepts //redux-thunk middleware calls that function and injects the SAME dispatch:
    try {
        console.log("checking---", dispatch)
        dispatch({ type: ADD_PRODUCT_REQUEST })
        const response = await fetch(`${api_url}/api/products`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",

            },
            body: JSON.stringify(newProduct)
        })

        if (!response.ok) {
            throw new Error("Failed to add new product")
        }

        const data = await response.json()
        dispatch({ type: ADD_PRODUCT_SUCCESS, payload: data })
    }
    catch (e) {
        dispatch({ type: ADD_PRODUCT_FAILURE, payload: e.message })
    }
}

/*Note

useDispatch is a React hook.
React hooks can only be called:
Inside a React function component, or
Inside another custom hook.
This is plain JS function
*/

export default addProductRequest;
