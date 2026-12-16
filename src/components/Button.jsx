import React from 'react'
import './Button.css'

export default function Button({children , onAction }) {


    // console.log(children, onAction )
  return (
    <button className="button" onClick={onAction}>
        {children}
    </button>
  )
}
