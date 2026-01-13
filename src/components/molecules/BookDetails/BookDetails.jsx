import { Box, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RatingIcon from '@mui/icons-material/Star';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';

export default function BookDetails() {
    const bookIdParams = useParams().bookId
    // const [bookId]=useParams
    const [bookDetails, setBookDetails] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)
    const api_url = import.meta.env.VITE_API_URL
    console.log(bookIdParams)

    useEffect(() => {
        if (bookIdParams) {
            axios.get(api_url + '/api/books/' + bookIdParams)
                .then((data) => {
                    console.log(data)
                    setBookDetails(data.data)
                    setLoading(false)
                }).catch((e) => {
                    console.log(e)
                    setLoading(false)
                    setError(e)
                })
        }
    }, [bookIdParams])

    if (loading) {
        return <p>Loading....</p>
    }
    if (error) {
        return <p> Error loading book details : {error.message}</p>
    }
    return (
        <div>
            <Box >
                <Typography variant="body2" color="textSecondary">
                    <b>id :</b>   {bookDetails?.id}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    <b>isbn :</b> {bookDetails?.isbn}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    <b>Author :</b>{bookDetails?.author}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    <b>Price : </b><CurrencyRupeeIcon fontSize="small" />{bookDetails?.price}
                </Typography>

                <Typography variant="body2" color="textSecondary"><b>Published Year :</b> {bookDetails?.publishedYear}</Typography>
                <Typography variant="body2" color="textSecondary"><b>Rating :</b> {bookDetails?.rating} <RatingIcon fontSize="small" /></Typography>
                {/* {
                    Object.entries(bookDetails).map(([key, value]) => (
                        <Typography  key={key} variant="body2" color="textSecondary">
                            <b>{key} : </b>{value}
                        </Typography>
                    ))
                } */}
            </Box>

        </div >
    )
}