import React, { useEffect, useState } from 'react';
import {
    Paper, Box, Typography, Divider, Grid, Button, Dialog,
    DialogActions, DialogContent, DialogTitle, TextField, Alert, Snackbar
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import InputAdornment from '@mui/material/InputAdornment';
import AccountCircle from '@mui/icons-material/People';
import EmailIcon from '@mui/icons-material/Email';
import CheckIcon from '@mui/icons-material/Check'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import { Form, useFormik } from "formik";
import * as Yup from 'yup';
import axios from 'axios';
import Logout from '../Logout/Logout';

export default function MyAccount() {
    const [userDetails, setUserDetails] = useState(null)
    const [open, setOpen] = useState(false)
    const [id, setId] = useState('')
    const [error, setError] = useState(null)
    const [alert, setAlert] = useState(false)
    const [loading, setLoading] = useState(true)
    const api_url = import.meta.env.VITE_API_URL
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
        email: Yup.string()
            .email('Invalid email address')
            .matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/, 'Invalid email format')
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

    const initialValues = React.useMemo(() => ({
        firstName: userDetails?.firstName || '',
        lastName: userDetails?.lastName || '',
        userName: userDetails?.name || '',
        email: userDetails?.emailId || '',
        dob: userDetails?.dob || '',
        mobileNo: userDetails?.mobileNo || ''
    }), [userDetails]); // empty dependency means stable object

    const formik = useFormik({
        initialValues,
        enableReinitialize: true,
        validationSchema: validationForm,
        onSubmit: values => {
            console.log('Form data', values);
            const jsonData = {
                firstName: values.firstName,
                lastName: values.lastName,
                email: values.email,
                dob: values.dob,
                mobileNo: values.mobileNo,
                id: id
            };
            const jsonDataString = JSON.stringify(jsonData);
            console.log('JSON DATA STRING:', jsonDataString);
            axios.post(`${api_url}/api/edituserdetails`, jsonData, {
                headers: {
                    "Content-Type": "application/json",
                }
            }).then((response) => {
                setOpen(false)
                console.log(response)
                setError(null)
                setAlert(true)
            }).catch((e) => {
                setError(e.message)
                setAlert(true)
            })

        },
    });

    useEffect(() => {
        if (localStorage.getItem("user")) {
            let user = JSON.parse(localStorage.getItem("user"))
            setId(user.id)
            fetch(`${api_url}/api/userdetails/${user.id}`)
                .then(res => res.json())
                .then((data) => {
                    setUserDetails(data)
                    setLoading(false)
                }).catch((e) => {
                    setError(e.message)
                    setAlert(true)
                    setLoading(false)
                })
        }
    }, [open])

    const EditDetails = () => {
        return (
            <form onSubmit={formik.handleSubmit}>
                <TextField readOnly sx={{ margin: '5px' }} fullWidth label="UserName" variant="outlined" name="userName"
                    value={formik.values.userName}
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
                <TextField autoFocus={false} sx={{ margin: '5px' }} fullWidth label="First Name" variant="outlined" name="firstName"
                    value={formik.values.firstName}
                    onChange={formik.handleChange}
                    helperText={formik.touched.firstName && formik.errors.firstName}
                    onError={formik.errors.firstName && Boolean(formik.errors.firstName)}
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
                <Button fullWidth sx={{ margin: '5px' }} variant="contained" type="submit">Save Details</Button>

            </form>
        )
    }

    if (loading) {
        return <div><h2>Loading....</h2></div>
    }


    return (
        <div>
            {
                <Snackbar
                    open={alert}
                    autoHideDuration={2000}   // 1 second
                    onClose={() => setAlert(false)}
                    anchorOrigin={{ vertical: "center", horizontal: "center" }}
                >
                    {error ?
                        <Alert severity="error" sx={{ mb: 2 }}> Error : {error}</Alert> :
                        <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
                            Saved Details Successfully!
                        </Alert>}

                </Snackbar>
            }
            {userDetails && <Paper elevation={2} sx={{ padding: 5, marginBottom: 10, backgroundColor: '#f1f2f6' }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, flexWrap: "wrap", marginBottom: 3 }}>
                    <Typography variant="h5" fontWeight={700}>
                        My Information
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        <Button onClick={() => setOpen(true)}><EditIcon fontSize='medium' /></Button>
                        <Logout />
                    </Typography>
                </Box>
                <Divider />

                <Grid container spacing={3} sx={{ display: 'flex', marginTop: 5 }}>
                    <Grid size={12} sx={{ display: 'flex', justifyContent: 'left' }} >
                        <Typography variant="body2" fontSize={16}>
                            <b>UserName</b> : {userDetails.name}
                        </Typography>
                    </Grid>

                    <Grid size={6} sx={{ display: 'flex', justifyContent: 'left', fontSize: 15 }}>
                        <Typography variant="body2" fontSize={16}>
                            <b>First Name</b> : {userDetails.firstName}
                        </Typography>
                    </Grid>
                    <Grid size={6} sx={{ display: 'flex', justifyContent: 'left' }}>
                        <Typography variant="body2" fontSize={16}>
                            <b>Last Name</b> : {userDetails.lastName}
                        </Typography>
                    </Grid>
                    <Grid size={6} sx={{ display: 'flex', justifyContent: 'left' }}>
                        <Typography variant="body2" fontSize={16}>
                            <b>Email-Id</b> : {userDetails.emailId}
                        </Typography>
                    </Grid>
                    <Grid size={6} sx={{ display: 'flex', justifyContent: 'left' }}>
                        <Typography variant="body2" fontSize={16}>
                            <b>Mobile No</b> : {userDetails.mobileNo}
                        </Typography>
                    </Grid>
                    <Grid size={12} sx={{ display: 'flex', justifyContent: 'left' }}>
                        <Typography variant="body2" fontSize={16}>
                            <b>DOB</b> : {userDetails.dob}
                        </Typography>
                    </Grid>
                </Grid>

            </Paper>}
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                keepMounted
                disableEnforceFocus
            >
                <DialogTitle id="alert-dialog-title">
                    Edit Your Details
                </DialogTitle>
                <DialogContent>
                    {EditDetails()}
                </DialogContent>
                <DialogActions>
                    <Button autoFocus onClick={() => {
                        setOpen(false)
                        //  navigate('/dashboard/books/', { replace: true })
                    }}>
                        CLOSE
                    </Button>
                </DialogActions>
            </Dialog>
        </div >
    )
}