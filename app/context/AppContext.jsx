
import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [count, setCount] = useState(0);
    const [contacts, setContacts] = useState([]);

    return (
        <AppContext.Provider value={{ count, setCount, contacts, setContacts }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useAppContext must be used within an AppProvider");
    }
    return context;
};