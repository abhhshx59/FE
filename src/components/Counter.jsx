import React, { useState } from "react";
import "./Counter.css";
import Button from "./Button";
import CountValue from "./CountValue";

export default function Counter() {
  const [count, setCount] = useState(0);

  function subtract() {
    if (count < 1) {
      return;
    }

    setCount((currentValue) => currentValue - 1);
  }

  function add() {
    setCount((currentValue) => {
      return currentValue + 1;
    });
  }

  return (
    <div className="counter">
      <Button onAction={subtract} >Subtract</Button>
      
      <CountValue >
        {count}
      </CountValue>

      <Button onAction={add}>
        <span>Add</span>
      </Button>
    </div>
  );
}
