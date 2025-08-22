import { collection, getDocs } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { fireStore } from "../firebase";

const Context = createContext(null);

export const itemsContext = () => useContext(Context);

export const ItemContextProvider = ({ children }) => {
    const [items, setItems] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchItemsFromFireStore = async () => {
            try {
                const productCollection = collection(fireStore, 'Products');
                const productSnapshot = await getDocs(productCollection); 
                const productList = productSnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setItems(productList);
            } catch (error) {
                console.log('Error fetching product items: ' + error);
            } finally {
                setLoading(false);  
            }
        };

        fetchItemsFromFireStore();
    }, []);
    return (
        <>
            <Context.Provider value={{ items, setItems, loading }}>
                {children}
            </Context.Provider>

        </>
    )
}