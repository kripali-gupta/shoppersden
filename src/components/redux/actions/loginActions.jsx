import { LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAILURE } from './loginTypes';
const api_url = import.meta.env.VITE_API_URL
export const loginRequest = (loggedInUser) => async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });
    //console.log(" loginreq ", JSON.stringify(loggedInUser))
    try {
        const response = await fetch(`${api_url}/api/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(loggedInUser),
        })

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();

        // localStorage.setItem("authToken", data.token)
        dispatch({ type: LOGIN_SUCCESS, payload: data });
    } catch (error) {
        dispatch({ type: LOGIN_FAILURE, payload: error.message });
    }
}