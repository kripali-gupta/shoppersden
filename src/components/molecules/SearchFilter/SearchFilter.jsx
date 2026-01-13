import { useMemo, useState } from "react"
import React from 'react'

//outer function receive static wrapped component for HOC (runs at once)
export default function SearchFilter(ClothingWrappedComponent, title) {

    //inner function- actual react component to recieve props from parent

    return function SearchFilter({ items }) {
        const [search,setSearch]=useState('')
        const filteredItems = useMemo(() => {
            var q = search.toLowerCase();
            if (!q) return items;
            return items.filter((i) =>
                String(i?.name ?? "").toLowerCase().includes(q)
            );
        },[items,search])

        return (
            <ClothingWrappedComponent 
             search={search}
             setSearch={setSearch}
             title={title}
             items={filteredItems}
            />
        )
    }
}