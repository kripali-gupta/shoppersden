import React from "react";
import './Help.css'
import { Typography } from "@mui/material";

export default function Help() {
    return (
        <div className="contact-page">
            <Typography variant="h5">Contact Us</Typography>
            <p>
                Need help? We’re here to assist you with questions about gifts, books,
                or any of our items.
            </p>

            <div className="contact-info">
                <Typography variant="h5">Our Details</Typography>
                <p><strong>Email:</strong> support@shoppersden.com</p>
                <p><strong>Phone:</strong> +91 2222-555-888</p>
                <p><strong>Address:</strong> 123 Shopper Street,Mumbai ,India</p>
            </div>

            <div className="help-info">
                <Typography variant="h5">How we can help</Typography>
                <ul>
                    <li>Questions about orders, shipping, or returns</li>
                    <li>Recommendations for gifts and books</li>
                    <li>Help with account or membership</li>
                </ul>
            </div>
        </div>
    );
};


