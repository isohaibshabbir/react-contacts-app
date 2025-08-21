import React from "react";
import { Link } from "react-router";
import { useNavigate } from 'react-router';
import CustomLink from '../components/CustomLink';
import { useAppContext } from "../context/AppContext";

export default function Form() {
    const [name, setName] = React.useState("");
    const navigate = useNavigate();
    const { count } = useAppContext();
    const { contacts, setContacts } = useAppContext();


    const createItem = async (newItem) => {
        try {
            const response = await fetch('http://localhost:3000/contacts/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newItem),
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const allContacts = await response.json();
            // Update state to include the new item
            // setData(prevData => [...prevData, createdItem]);
            console.log(allContacts);
        } catch (error) {
            console.error('Error creating item:', error);
        }
    };

    function addContact(e) {
        // const contactsListJson = localStorage.getItem("myContacts") || '[]';
        // console.log(contactsListJson);
        // console.log(contactsListJson);
        // const contactListJs = JSON.parse(contactsListJson);
        const contactsLsit = contacts;
        console.log(contactsLsit);
        const newContact = { name: name, number: '123456789', initials: 'AB' }
        // contactsLsit.push(newContact);
        // localStorage.setItem("myContacts", JSON.stringify(contactListJs));
        // setContacts(contactsLsit);

        createItem(newContact);

        navigate('/');

    }
    const onInputChange = (e) => {
        console.log(e.target.value);
        setName(e.target.value);
        // nameInput.value = e.target.value;
    }

    // function moveToHome(e) {
    //     console.log(nameInput.value);
    //     window.location.href = 'file:///C:/Users/shabbsoh/Desktop/Mern%20Bootcamp%202025/contacts-app/HomePage/first%20page.html';

    // }
    return (
        <>
            <label for="name">Name (4 to 8 characters):</label>

            <input type="text" id="name" name="name" required size="10" onChange={onInputChange} />
            <input id='addButton' class="styled" type="button" value="Add to contacts" onClick={addContact} />
            <br />

            <p>Count: {count}</p>
            <br />
            {/*CSS in JS*/}
            <CustomLink to="/">Home</CustomLink>

        </>
    )
};