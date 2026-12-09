import { createContext, useContext, useEffect, useState } from "react";
import { collection, doc, onSnapshot, addDoc, updateDoc, deleteDoc, writeBatch } from "firebase/firestore";
import { db } from "../services/firebase";
import { useAuth } from "./AuthContext";


const WishlistContext = createContext(null);

const IN_TaxRate = 1.07;

export function WishlistProvider({children})
{
    const { user } = useAuth();
    const [items, setItem] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(()=>
    {
        if (!user)
        {
            return;
        }

        const reference = collection(db, "users", user.uid, "wishlist");
        const unsubscribe = onSnapshot(reference,
        (snap) => {
            setItem(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
            setLoading(false);
        },
        (err) =>
        {
            console.log(err);
            setLoading(false);
        });

        return unsubscribe;
    },[user]);

    const cartItems = items.filter((i)=> i.inCart);
    
    const cartCount = cartItems.reduce((sum, i) => sum + Number(i.quantity || 1), 0);
    
    const subtotal = cartItems.reduce((sum, i) => sum + Number(i.price) * Number(i.quantity || 1), 0);

    const total = subtotal * IN_TaxRate;

    const itemRef = (id) => doc(db, "users", user.uid, "wishlist", id);

    //CRUDE FUNCTIONALITY
    const addItem = (data) =>
    {
        return addDoc(collection(db, "users", user.uid, "wishlist"),
         {
            ...data,
            price: Number(data.price),
            quantity: Number(data.quantity || 1),
            inCart: false,
         });
    }

    const deleteItem = (id) =>
    {
        return deleteDoc(itemRef(id));
    }

    const updateItem = (id, data) =>
    {
        return updateDoc(itemRef(id),
        {
            ...data,
            price: Number(data.price),
            quantity: Number(data.quantity || 1)
        })
    }

    const toggleCart = (items)=>
    {
        return updateDoc(itemRef(items.id), 
        {
            inCart: !items.inCart
        })
    }

    const clearAll =()=>
    {
        const batch = writeBatch(db);
        items.forEach((i) => batch.delete(itemRef(i.id)));
        return batch.commit();
    }

    return(
        <WishlistContext.Provider
            value={{
                items, loading, cartItems, cartCount, subtotal, total,
                addItem, deleteItem, updateItem, clearAll, toggleCart
            }}
        >
            {children}
        </WishlistContext.Provider>
    )


}

export function useWishlist()
{
    return useContext(WishlistContext);
}