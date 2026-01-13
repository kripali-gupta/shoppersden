import React from 'react';
import { useState, useEffect } from 'react';
import './Menu.css';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import Grid from '@mui/material/Grid';
import { Outlet, useLocation, useNavigate } from "react-router-dom";

function HorizontalMenu() {
  const [top, setTop] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Top tab route mapping
  const topRoutes = {
    "/dashboard/home": "1",
    "/dashboard/admin": "5",
    "/dashboard/myaccount": "2",
    "/dashboard/faqs": "3",
    "/dashboard/help": "4",
  };

  // ✅ Left tab route mapping
  const leftRoutes = {
    "/dashboard/books": "6",
    "/dashboard/gifts": "7",
    "/dashboard/clothing": "8",
    "/dashboard/sports": "9",
    "/dashboard/products": "10",
  };

  const [topValue, setTopValue] = useState("1");
  const [leftValue, setLeftValue] = useState("6");

  // ✅ Sync tab selection with URL
  useEffect(() => {
    const path = location.pathname;
    console.log("Current Path:", path);

    if (topRoutes[path]) {
      setTopValue(topRoutes[path]);
      console.log("Top Tab Value Set To:", topRoutes[path]);
    }

    if (leftRoutes[path]) {
      setLeftValue(leftRoutes[path]);
      console.log("Left Tab Value Set To:", leftRoutes[path]);
    }
  }, [location.pathname]);

  const handleTopChange = (e, newValue) => {
    setTopValue(newValue);
    console.log("Top Tab Changed To:", newValue);
    const tabToRoute = {
      "1": "home",
      "5": "admin",
      "2": "myaccount",
      "3": "faqs",
      "4": "help",
    };
    setTop(true)
    navigate(tabToRoute[newValue]);
  };

  const handleLeftChange = (e, newValue) => {
    setLeftValue(newValue);
    console.log("Left Tab Changed To:", newValue);
    const tabToRoute = {
      "6": "books",
      "7": "gifts",
      "8": "clothing",
      "9": "sports",
      "10": "products"
    };
    setTop(false)
    navigate(tabToRoute[newValue]);
  };



  return (
    <Grid container spacing={2} sx={{ width: '100%', display: 'flex', float: 'inline-end' }} >
      <TabContext value={top && topValue}>
        <Grid size={{ xs: 12, md: 12 }}>
          <TabList orientation="horizontal" variant="scrollable" onChange={handleTopChange} aria-label="Horizontal tabs example" sx={{ borderBottom: 1, borderColor: 'divider', marginLeft: 27 }}>
            <Tab label="Home" value="1"></Tab>
            <Tab label="Admin" value="5"></Tab>    
            <Tab label="FAQ" value="3"></Tab>
            <Tab label="Help" value="4"></Tab>
             <Tab label="My Account" value="2"></Tab>
          </TabList>
        </Grid>
      </TabContext>
      <TabContext value={!top && leftValue}>
        <Grid size={{ xs: 12, md: 2 }}>
          <TabList orientation="vertical" variant="scrollable" onChange={handleLeftChange} aria-label="Vertical tabs example" sx={{ borderRight: 1, borderColor: 'divider' }}>
            <Tab label="Books" value="6"></Tab>
            <Tab label="Gifts" value="7"></Tab>
            <Tab label="Clothing" value="8"></Tab>
            <Tab label="Sports" value="9"></Tab>
            <Tab label="Products" value="10"></Tab>
          </TabList>
        </Grid>
        <Grid size={{ xs: 6, md: 8 }}>
          {/* ✅ ROUTE CONTENT */}
          <Box sx={{ flex: 1, p: 2, marginLeft: '20px' }}>
            <Outlet />
          </Box>
        </Grid>
      </TabContext >
    </Grid >
  )

}


export default HorizontalMenu;