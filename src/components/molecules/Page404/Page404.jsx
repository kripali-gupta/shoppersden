import React from 'react';

import './Page404.css';

import { Box, Paper, Typography } from '@mui/material';
const Page404 = () => (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70vh' }}>

        <Typography variant="h1" component="h1" className="Page 404 Not Exist"></Typography>
        <Typography variant="body1" className="Page404-Message">
            Oops! The page you are looking for does not exist.
        </Typography>


    </Box>
);



export default Page404;