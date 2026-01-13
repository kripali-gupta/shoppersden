import React, { useEffect, useState } from "react"
import { Box, TextField, Button, Alert, Snackbar } from '@mui/material';
import { Form, useFormik } from "formik";
import InputAdornment from '@mui/material/InputAdornment';
import AccountCircle from '@mui/icons-material/People';
import LockIcon from '@mui/icons-material/Lock';
import CheckIcon from '@mui/icons-material/Check'
import * as Yup from 'yup';
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginRequest } from "../../redux/actions/loginActions";
import { useAuth } from "../AuthProvider/AuthProvider";


export default function Login({ newUserState, isLoggedInState }) {

  const [showAlert, setAlert] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { logging, loggingSuccess, loggingError, loggingData } = useSelector((s) => s.loginState)
  const { login } = useAuth()

  const validationForm = Yup.object({
    userName: Yup.string().required("UserName is required"),
    password: Yup.string().required("Password is required")
  })
  const api_url = import.meta.env.VITE_API_URL
  console.log("loggging--", useSelector((s) => s.loginState))

  useEffect(() => {
    if (loggingSuccess) {
      console.log("l", loggingData)
      login(loggingData)
      isLoggedInState(true)
      setAlert(true)
      navigate("/dashboard/home")
    } else {
      setAlert(false)
    }
  }, [loggingSuccess])



  const formik = useFormik({
    initialValues: {
      userName: "",
      password: ""
    },
    validationSchema: validationForm,
    onSubmit: (values) => {
      console.log("Submitted data-", values)


      const jsonData = {
        userName: values.userName,
        password: values.password
      }
      console.log("json string ", jsonData)
      const api = `${api_url}` + "/data"
      // console.log("API URL:", api);
      // fetch(api, {
      //   method: 'post',
      //   headers: {
      //     "Content-Type": "Application/json",
      //   },
      //   body: jsonData
      // })
      //   .then((response) => response.json())
      //   .then((data) => {
      //     console.log("response--", data)
      //     setAlert(true)
      //     isLoggedInState(true)
      //     navigate("/dashboard/home")
      //   })
      //   .catch((e) => console.log("error--", e))
      dispatch(loginRequest(jsonData))
      setAlert(true)
      // const token = localStorage.getItem('authToken')

      //  isLoggedInState(true)
      // navigate("/dashboard/home")
    },
  })

  const handleUser = () => {
    newUserState(true)
  }



  return (
    <div>

      <Box sx={{
        width: '50%', height: '100vh', display: 'flex',
        float: 'inline-end', padding: 5,
        flexDirection: 'column'
      }}> <Box sx={{ fontSize: '15px', color: 'blue', display: 'flex', float: 'inline-start' }}>
          <a href="#" sx={{ fontColor: 'blue' }} onClick={handleUser} >New User? Register here</a>
        </Box>
        {showAlert && <> {loggingSuccess && <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
          "Login Successful!"
        </Alert>}
          {loggingError && (<Alert severity="error" sx={{ mb: 2 }}>Logging Failed: {loggingError}</Alert>)}</>}

        <form onSubmit={formik.handleSubmit}>
          <fieldset className='border-blue-700 border-2 rounded-md p-4'>
            <legend className='text-xl font-bold text-center text-blue-700 align-middle '>Login</legend>
            <TextField sx={{ margin: '5px' }} fullWidth label="UserName" variant="outlined" name="userName"
              value={formik.values.userName}
              onChange={formik.handleChange}
              helperText={formik.touched.userName && formik.errors.userName}
              onError={formik.touched.userName && formik.errors.userName && Boolean(formik.errors.userName)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <AccountCircle />
                    </InputAdornment>
                  )
                }
              }}
            />
            <TextField sx={{ margin: '5px' }} fullWidth type="Password" id="outlined-basic" label="Password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onError={formik.touched.password && formik.errors.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon />
                    </InputAdornment>
                  )
                }
              }} variant="outlined" name="password" />
            <Button fullWidth sx={{ margin: '5px' }} variant="contained" type="submit">Login</Button>
          </fieldset>
        </form>
      </Box>
    </div>
  )
}


