import React, { useEffect, useState } from 'react';
import './Sports.css'
import { Typography, Box, List, ListItem, Divider, TextField, ListItemText } from '@mui/material';
import useFilter from '../useFilter/useFilter';

export default function Sports() {

    const [sports, setSports] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)
    const { title, search, setSearch, items } = useFilter('Sports', sports)

    const api_url = import.meta.env.VITE_API_URL

    useEffect(() => {
        fetch(`${api_url}/api/sports`)
            .then((res) => res.json())
            .then((data) => {
                setSports(data.data)
                console.log(data)
                setLoading(false)
                setError(false)
            })
            .catch((e) => setError(e))
    }, [])

    if (loading) {
        return (<div>Loading...</div>)
    }
    if (error) {
        return (<div>Error in loading data...{error.message}</div>)
    }

    return (
        <Box>
            <Typography variant="h3" sx={{ marginBottom: 2 }}>
                {title}
            </Typography>
            <TextField fullWidth label="Search Sports" value={search}
                onChange={(e) => setSearch(e.target.value)} sx={{ mb: 2 }} />
            <List>
                {items.map((sport) => (
                    <>
                        <ListItem>
                            <ListItemText
                                primary={sport.name}
                                secondary={`Category: ${sport.category} | Price: $${sport.price}`}>

                            </ListItemText>
                        </ListItem>
                        <Divider />
                    </>
                ))}
            </List>
        </Box>
    )
}