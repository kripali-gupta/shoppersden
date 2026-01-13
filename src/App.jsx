import { Logo } from "./components/atom/Logo/Logo"
import Title from "./components/atom/Title/Title.jsx"
import Banner from "./components/atom/Banner/Banner.jsx"
import ShoppingHeader from './components/molecules/ShoppingHeader/ShoppingHeader.jsx'
import Login from "./components/molecules/Login/Login.jsx"
import Registration from "./components/molecules/Registration/Registration.jsx"
import { useState } from "react"
import Dashboard from "./components/organism/Dashboard/Dashboard.jsx"
import { Route, Routes, Navigate } from 'react-router-dom';
import Admin from './components/molecules/Admin/Admin.jsx';
import Books from './components/molecules/Books/Books.jsx';
import Clothing from './components/molecules/Clothing/Clothing.jsx';
import Gifts from './components/molecules/Gifts/Gifts.jsx';
import FAQ from './components/molecules/FAQ/FAQ.jsx';
import Help from './components/molecules/Help/Help.jsx';
import Home from './components/molecules/Home/Home.jsx';
import Sports from './components/molecules/Sports/Sports.jsx';
import Footer from "./components/molecules/Footer/Footer.jsx"
import './App.css'
import Page404 from "./components/molecules/Page404/Page404.jsx"
import ProtectedRoute from "./components/molecules/ProtectedRoute/ProtectedRoute.jsx"
import ShowProducts from "./components/molecules/ShowProducts/ShowProducts.jsx"
import MyAccount from "./components/molecules/MyAccount/MyAccount.jsx"


function App() {

  const [newUser, setUser] = useState(false)
  const [isLoginState, setLogin] = useState(false)


  return (
    <div sx={{ border: '10px solid #000', backgroundColor: '#000' ,padding:0}}>
      <ShoppingHeader />
      <Routes>
        <Route path="/" element={<Navigate to={isLoginState ? "/dashboard/home" : "/login"} />} />
        <Route path="/login" element={ newUser ? <Registration newUserState={setUser} /> : <Login newUserState={setUser} isLoggedInState={setLogin} />} />
        <Route path="/dashboard" element={<ProtectedRoute  ><Dashboard /></ProtectedRoute>} >
          <Route path="myaccount" element={<MyAccount />} />
          <Route path="admin" element={<Admin />} />
          <Route path="books" element={<Books />} >
            <Route path="bookdetails/:bookId" element={<Books />} />
          </Route>
          {/* <Route path="books/:bookId" element={<Books />} /> */} {/*can do like this also*/}
          <Route path="clothing" element={<Clothing />} />
          <Route path="gifts" element={<Gifts />} />
          <Route path="faqs" element={<FAQ />} />
          <Route path="help" element={<Help />} />
          <Route path="home" element={<Home />} />
          <Route path="sports" element={<Sports />} />
          <Route path="products" element={<ShowProducts />} />
        </Route>
        <Route path="*" element={<Page404 />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
