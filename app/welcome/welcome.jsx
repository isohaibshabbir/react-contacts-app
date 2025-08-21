import React, { useState, useEffect } from 'react';
import { useAppContext } from "../context/AppContext";
import MyButton from './MyButton';
import CustomLink from '../components/CustomLink';

export function Welcome() {
  const { count, setCount } = useAppContext();
  // const { contacts } = useAppContext();
  const [counter, setCounter] = useState(0);
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    getContacts();
  }, [])

  useEffect(() => {
    console.log('Count Changed', count);
  }, [count])

  let number = 20;

  function onClickHandler() {
    console.log("Button clicked!");
    number++;
    setCount(count + 1);
    setCounter(counter + 1);
  }
  const contactList = contacts || [];


  const getContacts = () => {
    fetch('http://localhost:3000/contacts')
      .then(response => response.json())
      .then(data => {
        console.log(data); 
        setContacts(data);
      })
      .catch(error => console.error('Error:', error));
  }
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
      <p> <br />Counter: {counter}</p>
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
