import React from "react";
import { Link } from "react-router";
import { useNavigate } from 'react-router';
import CustomLink from '../components/CustomLink';

export default function Form() {
    const [name, setName] = React.useState("");
    const navigate = useNavigate();

    function addContact(e) {
        const contactsListJson = localStorage.getItem("myContacts") || '[]';
        console.log(contactsListJson);
        console.log(contactsListJson);
        const contactListJs = JSON.parse(contactsListJson);
        console.log(contactListJs);
        const newContact = { name: name, number: '123456789', initials: 'AB' }
        contactListJs.push(newContact);
        localStorage.setItem("myContacts", JSON.stringify(contactListJs));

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
            {/*CSS in JS*/}
            <CustomLink to="/">Home</CustomLink>

        </>
    )
};