import React from 'react'
import "./Payments.css"
import { MdPayments } from "react-icons/md";
import PaymentOption from './PaymentOption';
import { HiOutlineCash } from "react-icons/hi";
import { MdOutlineQrCodeScanner } from "react-icons/md";
import { FaCreditCard } from "react-icons/fa";





export default function Payments() {
  return (
    <div className='main'>
        <div className='head'>
            <MdPayments />
            <h3>Payment Method</h3>
        </div>
        <div className='Options'>
        <PaymentOption >
            {<HiOutlineCash />}
            Cash on Delivery (COD)
             </PaymentOption>
        <PaymentOption>
        <MdOutlineQrCodeScanner />
        UPI (Scan & Pay)
        </PaymentOption>
        <PaymentOption>
        <FaCreditCard />
        Card / Net Banking
        </PaymentOption>
        
        </div>
    </div>
  )
}
