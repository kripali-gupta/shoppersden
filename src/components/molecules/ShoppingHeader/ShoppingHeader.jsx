import React from 'react'
import Banner from '../../atom/Banner/Banner'
import Title from '../../atom/Title/Title'
import { Logo } from '../../atom/Logo/Logo'
import './ShoppingHeader.css'
import Timer from '../../atom/Timer/Timer'


const ShoppingHeader = () => {
  return (
    <div className="shopper-header">

      <Logo />
      <Title />
      <Banner />
      <Timer />

    </div>
  )
}

export default ShoppingHeader