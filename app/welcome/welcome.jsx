import React from 'react';
import { useState } from 'react';
import MyButton from './MyButton';

export function Welcome() {
  const [count, setCount] = useState(0);
  let number = 20;

  function onClickHandler() {
    console.log("Button clicked!");
    number++;
    setCount(count + 1);
  }

  return (
    <div>
      <h1>
        My first react app
      </h1>
      <p> This is my first react app, where I am going to create contacts page</p>
      <p> Number: {number} <br />Count: {count}</p>
      <br />

      <MyButton onClick={onClickHandler} />

    </div >
  );
}
