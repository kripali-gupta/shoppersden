import React, { useEffect, useState } from "react"
import { Box, TextField, Button, Alert, Snackbar } from '@mui/material';
import { Form, useFormik } from "formik";
import InputAdornment from '@mui/material/InputAdornment';
import AccountCircle from '@mui/icons-material/People';
import LockIcon from '@mui/icons-material/Lock';
import CheckIcon from '@mui/icons-material/Check'
import EmailIcon from '@mui/icons-material/Email';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import * as Yup from 'yup';
import './Registration.css';
import { useDispatch, useSelector } from "react-redux";
import { registerUserRequest } from "../../redux/actions/registrationActions";

function Registration({ newUserState }) {
  const dispatch = useDispatch()
  const { registering, registerSuccess, registerData, registerError } = useSelector((s) => s.registerState)
  console.log("register ", useSelector((s) => s.registerState))
  const [showAlert, setAlert] = useState(false)
  const validationForm = Yup.object({
    firstName: Yup.string()
      .min(3, 'Must be at least 3 characters')
      .max(25, 'Must be 25 characters or less')
      .matches(/^[A-Za-z]+$/, 'Only alphabetic characters are allowed')
      .required('Required'),
    lastName: Yup.string()
      .min(3, 'Must be at least 3 characters')
      .max(20, 'Must be 20 characters or less')
      .matches(/^[A-Za-z]+$/, 'Only alphabetic characters are allowed')
      .required('Required'),
    userName: Yup.string()
      .min(5, 'Must be at least 5 characters')
      .max(10, 'Must be 10 characters or less')
      .matches(/^[A-Za-z0-9_]+$/, 'Only alphanumeric characters and underscores are allowed')
      .required('Required'),
    email: Yup.string()
      .email('Invalid email address')
      .matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/, 'Invalid email format')
      .required('Required'),
    password: Yup.string()
      .min(8, 'Must be at least 8 characters')
      .matches(/[A-Z]/, 'Must contain at least one uppercase letter')
      .matches(/[a-z]/, 'Must contain at least one lowercase letter')
      .matches(/[0-9]/, 'Must contain at least one number')
      .matches(/[@$!%*?&]/, 'Must contain at least one special character')
      .required('Required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Required'),
    dob: Yup.date()
      //.max(new Date(), 'Date of Birth cannot be in the future')
      //.matches(/^\d{4}-\d{2}-\d{2}$/, 'Date of Birth must be in the format YYYY-MM-DD')
      .required('Required'),
    mobileNo: Yup.number()
      .typeError('Must be a number')
      .min(1000000000, 'Must be at least 10 digits')
      .max(9999999999, 'Must be at most 10 digits')
      .required('Required'),
  });

  useEffect(() => {
    if (registerSuccess) {
      // setAlert(true)
      newUserState(false)
      dispatch({ type: 'REGISTER_USER_REMOVE' })
    }
  }, [registerSuccess])

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      userName: '',
      email: '',
      password: '',
      confirmPassword: '',
      dob: '',
      mobileNo: '',

    },
    validationSchema: validationForm,
    onSubmit: values => {
      console.log('Form data', values);
      const jsonData = {
        firstName: values.firstName,
        lastName: values.lastName,
        userName: values.userName,
        email: values.email,
        password: values.password,
        dob: values.dob,
        mobileNo: values.mobileNo,
      };
      const jsonDataString = JSON.stringify(jsonData);
      console.log('JSON DATA STRING:', jsonDataString);
      dispatch(registerUserRequest(jsonData))

    },
  });

  return (

    <div>
      <div>
        {registerSuccess &&
          <Snackbar
            open={showAlert}
            autoHideDuration={2000}   // 2 second
            onClose={() => setAlert(false)}
            anchorOrigin={{ vertical: "center", horizontal: "center" }}
          >
            <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
              "Registration Successful!"
            </Alert>
          </Snackbar>
        }
      </div>
      <Box sx={{
        width: '50%', height: '100vh', display: 'flex',
        float: 'inline-end', justifyContent: 'center', padding: 5, marginBottom: 20, flexWrap: 'wrap'
      }}>
        {/* {registerSuccess && (<Alert severity="success" sx={{ mb: 2 }}>Registration Successful!</Alert>)} */}
        {registerError && (<Alert severity="error" sx={{ mb: 2 }}>Registration Failed: {registerError}</Alert>)}

        <form onSubmit={formik.handleSubmit}>
          <fieldset className='border-blue-700 border-2 rounded-md p-4'>
            <legend className='text-xl font-bold text-center text-blue-700 align-middle '>Registration Form</legend>
            <TextField sx={{ margin: '5px' }} fullWidth label="First Name" variant="outlined" name="firstName"
              value={formik.values.firstName}
              onChange={formik.handleChange}
              helperText={formik.touched.firstName && formik.errors.firstName}
              onError={formik.touched.firstName && formik.errors.firstName && Boolean(formik.errors.firstName)}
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
            <TextField sx={{ margin: '5px' }} fullWidth label="Last Name" variant="outlined" name="lastName"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              helperText={formik.touched.lastName && formik.errors.lastName}
              onError={formik.touched.lastName && formik.errors.lastName && Boolean(formik.errors.lastName)}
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
            <TextField sx={{ margin: '5px' }} fullWidth type="Password" id="outlined-basic" label="Confirm Password"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onError={formik.touched.confirmPassword && formik.errors.confirmPassword && Boolean(formik.errors.confirmPassword)}
              helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon />
                    </InputAdornment>
                  )
                }
              }} variant="outlined" name="confirmPassword" />
            <TextField sx={{ margin: '5px' }} fullWidth label="Email" variant="outlined" name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              helperText={formik.touched.email && formik.errors.email}
              onError={formik.touched.email && formik.errors.email}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  )
                }
              }}
            />
            <TextField sx={{ margin: '5px' }} type="date" fullWidth label="DOB" variant="outlined" name="dob"
              value={formik.values.dob}
              onChange={formik.handleChange}
              helperText={formik.touched.dob && formik.errors.dob}
              onError={formik.touched.dob && formik.errors.dob && Boolean(formik.errors.dob)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarMonthIcon />
                    </InputAdornment>
                  )
                }
              }}
            />
            <TextField sx={{ margin: '5px' }} fullWidth label="Mobile No" variant="outlined" name="mobileNo"
              value={formik.values.mobileNo}
              onChange={formik.handleChange}
              helperText={formik.touched.mobileNo && formik.errors.mobileNo}
              onError={formik.touched.mobileNo && formik.errors.mobileNo}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneInTalkIcon />
                    </InputAdornment>
                  )
                }
              }}
            />
            <Button fullWidth sx={{ margin: '5px' }} variant="contained" type="submit">Register</Button>
          </fieldset>
        </form>
      </Box>
    </div>
  )
}

export default Registration;