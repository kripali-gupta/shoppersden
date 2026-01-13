import { REGISTER_USER_FAILURE, REGISTER_USER_REQUEST, REGISTER_USER_SUCCESS } from "./registrationTypes";
const api_url = import.meta.env.VITE_API_URL

export const registerUserRequest = (newUser) => async (dispatch) => {
    // redux-thunk uses middleware inercepts //redux-thunk middleware calls that function and injects the SAME dispatch:
    try {
       // console.log("checking---", newUser)
        dispatch({ type: REGISTER_USER_REQUEST })
        const response = await fetch(`${api_url}/api/auth/register`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",

            },
            body: JSON.stringify(newUser)
        })

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json()
        dispatch({ type: REGISTER_USER_SUCCESS, payload: data })
    }
    catch (e) {
        dispatch({ type: REGISTER_USER_FAILURE, payload: e.message })
    }
}