import { Box, Paper, Typography } from '@mui/material';
import React from 'react';
import './FAQ.css'

export default function FAQ() {
    const faqData = [
        {
            question: "What are some popular gift ideas for birthdays?",
            answer: "Popular birthday gifts include personalized items, books, gift cards, and hobby-related accessories."
        },
        {
            question: "Do you offer gift wrapping services?",
            answer: "Yes, we provide gift wrapping at checkout. You can also add a custom message card."
        },
        {
            question: "Can I include a personalized message with my gift?",
            answer: "Absolutely! You can add a message during checkout, and we’ll print it on a card."
        },
        {
            question: "What are the best gifts for book lovers?",
            answer: "Book lovers often appreciate bestselling novels, collector’s editions, reading lights, or book-themed merchandise."
        },
        {
            question: "Do you sell both physical books and e-books?",
            answer: "Yes, we offer both formats. You can choose paperback, hardcover, or digital e-books."
        },
        {
            question: "Can I pre-order upcoming book releases?",
            answer: "Yes, pre-orders are available for select titles. You’ll receive your copy as soon as it’s released."
        },
        {
            question: "Do you offer discounts on bulk book purchases?",
            answer: "We provide special discounts for bulk orders. Contact our support team for details."
        },
        {
            question: "What is your return policy for gifts and books?",
            answer: "Returns are accepted within 30 days if items are unused and in original condition."
        },
        {
            question: "How can I track my order?",
            answer: "Once shipped, you’ll receive a tracking link via email to monitor your package."
        }
    ];



    return (
        <div className="faq-section">
            <Paper elevation={2} sx={{marginBottom:10,padding:2}}>
                <Typography variant="h4">Frequently Asked Questions ?</Typography>
                {faqData.map((item, index) => (
                    <Box key={index} sx={{ margin: 3 }}>
                        <Typography variant='body2'><b>Ques - </b>{item.question}</Typography>
                        <Typography variant='body2'><b>Ans - </b>{item.answer}</Typography>
                    </Box>
                ))}
            </Paper>
        </div>
    );



}