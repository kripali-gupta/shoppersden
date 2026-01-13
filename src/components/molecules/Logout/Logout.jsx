import React,{useState} from "react";
import {
    Dialog,
    DialogActions, DialogContent, DialogTitle,Button
} from '@mui/material';

import { useAuth } from "../AuthProvider/AuthProvider";
import LogoutIcon from '@mui/icons-material/Logout';



export default function Logout() {

    const [open, setOpen] = useState(false)
    const { logout } = useAuth()

    return (<>
    <LogoutIcon sx={{cursor:'pointer'}} fontSize="medium" onClick={()=>setOpen(true)}/>
    <Dialog
        open={open}
        onClose={() => {
            setOpen(false)
        }}
    >
        <DialogTitle id="alert-dialog-title">
            Logout
        </DialogTitle>
        <DialogContent>
            Do you want to Logout ?
        </DialogContent>
        <DialogActions>
            <Button onClick={() => {
                setOpen(false)
                logout()
            }}>
                Yes
            </Button>
            <Button autoFocus onClick={() => {
                setOpen(false)
            }}>
                No
            </Button>
        </DialogActions>
    </Dialog></>)
}