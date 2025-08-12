import React from 'react';
import { useState } from 'react';
import MyButton from './MyButton';
import CustomLink from '../components/CustomLink';

export function Welcome() {
  const [count, setCount] = useState(0);
  let number = 20;

  function onClickHandler() {
    console.log("Button clicked!");
    number++;
    setCount(count + 1);
  }
  const contactList = JSON.parse(localStorage && localStorage.getItem("myContacts"));

  // const contactParentItem = document.getElementById('contactList');
  // contactList.forEach((item) => {
  //   const newDiv = document.createElement('div');
  //   newDiv.classList.toggle('contact-card');
  //   newDiv.textContent = item.name;
  //   contactParentItem.appendChild(newDiv);
  // })

  return (
    <div>
      <h1>
        My first react app
      </h1>
      <p> This is my first react app, where I am going to create contacts page</p>
      <p> Number: {number} <br />Count: {count}</p>
      <br />

      <MyButton onClick={onClickHandler} />
      <br />
      <CustomLink to="/about">About Us</CustomLink>
      <br />
      <CustomLink to="/add-contact">Add contact</CustomLink>



      <div id='contactList'>
        {
          contactList && contactList.map((item) => {
            return (<>
              <div classname='contact-card'>
                {item.name}
                <br />
                {item.number}
              </div>
            </>)
          })
        }
      </div>

    </div >
  );
}
