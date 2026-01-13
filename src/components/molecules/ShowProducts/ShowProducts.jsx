import { Divider, List, ListItem, ListItemText, Box, Typography } from "@mui/material"
import React from "react"
import { useSelector } from "react-redux"

export default function ShowProducts() {
   
    const { loading, error, products } = useSelector((s) => s.productState)
    

    if (loading) {
        return <div>Loading...</div>
    }
    if (error && products.length == 0) {
        return (
            <>
                {console.log(error)}
                <div>Error in loading products : {error}</div>
            </>
        )
    }

    return (
        <Box sx={{ p: 3, margin: "auto" }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, textAlign: "center" }}>
                Products List in Redux Store: {products.length}
            </Typography>

            <List>
                {products.map((product) => (
                    <>
                        <ListItem key={product.id}>
                            <ListItemText primary={product.name} secondary={`Category: ${product.category} - Price: $${product.price}`} />
                        </ListItem>
                        <Divider />
                    </>
                ))}
            </List>
        </Box>
    )
}