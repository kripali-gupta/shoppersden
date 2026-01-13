import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardMedia, Typography, Grid, CardActions, 
    Button, Pagination, Stack, Box, TextField ,FormControl,MenuItem,Select} from '@mui/material';
import './Gifts.css';
//import axios from 'axios'

export default function Gift() {

    const [gifts, setGifts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [page, setPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('asc')
    let slicedItems = [];
    let pageCount = 0;
    let startIndex = 0;
    let endIndex = 0;
    const itemsPerPage = 6

    const api_url = import.meta.env.VITE_API_URL
    useEffect(() => {
        fetch(api_url + '/api/gifts')
            .then(response => response.json())
            .then((data) => {
                console.log("data--",data)
                setGifts(Array.isArray(data.data) ? data.data : []);
                setLoading(false)
            })
            .catch((e) => {
                console.log("Error in fetching gifts..",e)
                setLoading(false)
                setError(error)
            })
    }, [])

    function handleSortChange(event) {
    setSortBy(event.target.value);
   // setPage(1); // Reset to first page on new sort
  }

    if (loading) {
        return <div><h2>Loading....</h2></div>
    }
    if (error) {
        return <div><h3>Error in loading gifts : {error.message}</h3></div>
    }
    // Sorting
  

    const filteredGifts = gifts.filter(gift => {
        const name = (gift.name ?? '').toString().toLowerCase();
        const desc = (gift.description ?? '').toString().toLowerCase();
        return name.includes(searchTerm.toLowerCase()) || desc.includes(searchTerm.toLowerCase());
    });

      const sortedGifts = filteredGifts.sort((a, b) => {
        if (sortBy === 'asc') {
            return a.name.localeCompare(b.name);
        } else if (sortBy === 'desc') {
            return b.name.localeCompare(a.name);
        }
        return 0;
    });

    if (gifts.length > 0) {
        pageCount = Math.ceil(sortedGifts.length / itemsPerPage);
        startIndex = (page - 1) * itemsPerPage;
        endIndex = startIndex + itemsPerPage;
        slicedItems = sortedGifts.slice(startIndex, endIndex);
    }
    return (
        <div className="gifts-container">
            <Box sx={{ display: 'flex', alignItems: 'center',padding: "10px" }}>
                <TextField
                    label="Search Gifts"
                    variant="outlined"
                   // fullWidth
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <FormControl sx={{ marginLeft: '20px', minWidth: 200 }}>
                    <Select value={sortBy} displayEmpty onChange={handleSortChange}>
                        <MenuItem value="asc">Name: A to Z</MenuItem>
                        <MenuItem value="desc">Name: Z to A</MenuItem>

                    </Select>
                </FormControl>
            </Box>
            <Grid container spacing={3}>
                {slicedItems.length === 0 ? (
                    <Grid item xs={12}>
                        <Typography variant="h6">No gifts available.</Typography>
                    </Grid>
                ) : (
                    slicedItems.map((gift) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={gift.id}>
                            <Card className="gift-card">
                                <CardMedia
                                    component="img"
                                    height="200"
                                    image={gift.image}
                                    alt={gift.name}
                                />
                                <CardContent>
                                    <Typography variant="h6" component="div">
                                        {gift.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {gift.description}
                                    </Typography>
                                    <Typography variant="subtitle1" color="text.primary">
                                        Price: ${gift.price}
                                    </Typography>
                                </CardContent>
                                <CardActions>
                                    <Button size="small" color="primary">
                                        Buy Now
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))
                )}
            </Grid>
            <Stack spacing={2} sx={{ margin: '20px', alignItems: 'center' ,marginBottom:10}}>
                {slicedItems.length > 0 &&
                    <Pagination
                        count={Math.ceil(filteredGifts.length / itemsPerPage)}
                        page={page}
                        onChange={(event, value) => setPage(value)}
                        color="primary"
                    />}
            </Stack>
        </div>
    );
}