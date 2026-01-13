import React,{useState,useEffect} from 'react';
import './Clothing.css'

import SearchFilter from '../SearchFilter/SearchFilter'
import ClothingView from '../ClothingView/ClothingView';

export default function Clothing() {
    const [clothing, setClothing] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)
    // HOC for adding search filter functionality
    const ClothingViewUI = SearchFilter(ClothingView, "Clothing")
    const api_url=import.meta.env.VITE_API_URL

    useEffect(() => {
        fetch(`${api_url}/api/clothing`)
            .then((res) => res.json())
            .then((data) => {
                setClothing(data.data.data)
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


    return (<>
        <ClothingViewUI items={clothing} />
    </>)
}