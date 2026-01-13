import React from 'react'
import './ClothingView.css'
import { Typography, Box, List, ListItem, Divider, TextField, ListItemText } from '@mui/material';

export default function ClothingView({ title, search, setSearch, items}) {
  //wrapped component using in HOC
    return (<Box>
        <Typography variant="h3" sx={{ marginBottom: 2 }}>
            {title}
        </Typography>
        <TextField fullWidth label="Search Clothes" value={search}
            onChange={(e) => setSearch(e.target.value)} sx={{ mb: 2 }} />
        <List>
            {items.map((clothe) => (
                <>
                    <ListItem>
                        <ListItemText
                            primary={clothe.name}
                            secondary={`Category: ${clothe.category} | Price: $${clothe.price}`}>

                        </ListItemText>
                    </ListItem>
                    <Divider />
                </>
            ))}
        </List>
    </Box>)

}