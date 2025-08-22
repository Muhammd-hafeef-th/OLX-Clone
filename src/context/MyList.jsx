import { createContext, useContext, useEffect, useState } from "react";
import { fireStore } from '../firebase';
import { collection, query, where, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { userAuth } from "./Auth";

const MyListContext = createContext();

export const useMyList = () => useContext(MyListContext);

export const MyListContextProvider = ({ children }) => {
    const { user } = userAuth();
    const [myList, setMyList] = useState([]);
    const [loading, setLoading] = useState(true); 
    const [actionLoading, setActionLoading] = useState(false); 

    useEffect(() => {
        if (!user) {
            setMyList([]);
            setLoading(false);
            return;
        }
        setLoading(true);

        const q = query(
            collection(fireStore, "Products"),
            where("userId", "==", user.uid)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const list = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setMyList(list);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    const removeFromList = async (id) => {
        if (!user) return;
        try {
            setActionLoading(true);
            const itemRef = doc(fireStore, "Products", id);
            await deleteDoc(itemRef);
            setMyList((prevList) => prevList.filter((m) => m.id !== id));
            setActionLoading(false);
        } catch (error) {
            console.error("Error removing item:", error);
            setActionLoading(false);
        }
    };

    return (
        <MyListContext.Provider value={{ myList, setMyList, removeFromList, loading, actionLoading }}>
            {children}
        </MyListContext.Provider>
    );
};
