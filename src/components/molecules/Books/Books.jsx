import React from 'react';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import './Books.css';
import {
    Box, Chip, Divider, List, ListItem, ListItemAvatar, ListItemText,
    Typography, Paper, Stack, Pagination,
    Button, Dialog, DialogActions, DialogContent, DialogTitle
} from '@mui/material';
import { replace, useNavigate } from 'react-router-dom';

import './Books.css';
import BookDetails from '../BookDetails/BookDetails';

function Books() {
    const [items, setItems] = React.useState([]);
    const [page, setPage] = React.useState(1);
    const [limit, setLimit] = React.useState(5);
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState(null);
    const [totalPages, setTotalPages] = React.useState(1);
    const [totalItems, setTotalItems] = React.useState(0);
    const [open, setOpen] = React.useState(false)
    const navigate = useNavigate()


    const api_url = import.meta.env.VITE_API_URL


    React.useEffect(() => {
        fetch(`${api_url}/api/books?page=${page}&limit=${limit}`)
            .then((res) => res.json())
            .then((data) => {
                setItems(data.items)
                setLoading(false)
                setTotalItems(data.totalItems || 0);
                setTotalPages(data.totalPages || 1);
                console.log(data);
            })
            .catch((err) => {
                console.error('Error fetching books:', err);
                setError(err);
            })
            .finally(() => setLoading(false));

    }, [page, limit]);


    if (loading) {
        return <div>Loading books...</div>;
    }

    if (error) {
        return <div>Error loading books: {error.message}</div>;
    }

    const handlClickBook = (book) => {
        setOpen(true)
        //navigate(`/dashboard/books/${book.id}`)
        navigate(`/dashboard/books/bookdetails/${book.id}`)
    }

    return (
        <div className="books-container">

            <Paper elevation={2} sx={{ p: 1.5, borderRadius: 2 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, flexWrap: "wrap" }}>
                    <Typography variant="h5" fontWeight={700}>
                        Books
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        Total: <b>{totalItems}</b> • Page <b>{page}</b> / <b>{totalPages}</b> • Limit <b>{limit}</b>
                    </Typography>
                </Box>
                {items.length == 0 ? <div>
                    No books are available.
                </div> :
                    <List asx={{ width: '100%', bgcolor: 'background.paper', padding: 5 }}>
                        {
                            items.map((book) => (<>
                                <ListItem key={book.id}>
                                    <ListItemAvatar>
                                        <Button >
                                            <MenuBookIcon onClick={() => handlClickBook(book)} />
                                        </Button>
                                    </ListItemAvatar>
                                    <ListItemText primary={
                                        <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                                            <Typography variant="h6">
                                                {book.title}
                                            </Typography>
                                            <Box>
                                                <Chip label={book.category} />
                                                <Chip label={book.publishedYear} />
                                            </Box>
                                        </Box>

                                    } secondary={
                                        <Box>
                                            <Typography variant="body2" color="textSecondary">
                                                {book.isbn}
                                            </Typography>
                                            <Typography variant="body2" color="textSecondary">
                                                {book.author}
                                            </Typography>
                                            <Typography variant="body2" color="textSecondary">
                                                Price: <CurrencyRupeeIcon fontSize='small' />{book.price}
                                            </Typography>


                                        </Box>
                                    }>

                                    </ListItemText>
                                </ListItem>
                                <Divider />
                            </>
                            ))
                        }
                    </List>
                }
            </Paper>

            <Stack spacing={2} sx={{ marginTop: 5, marginBottom: 10, alignItems: 'center' }}>
                <Pagination
                    count={totalPages}
                    page={page}
                    onChange={(event, value) => setPage(value)}
                    color="primary"
                    disabled={loading || totalPages <= 1}
                />
            </Stack>

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
            >
                <DialogTitle id="alert-dialog-title">
                    Book Details
                </DialogTitle>
                <DialogContent>
                    <BookDetails />
                </DialogContent>
                <DialogActions>
                    <Button autoFocus onClick={() => {
                        setOpen(false)
                        navigate('/dashboard/books/', { replace: true })
                    }}>
                        OK
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    )
}



export default Books;