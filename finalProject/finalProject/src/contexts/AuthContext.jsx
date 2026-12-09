import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../services/firebase";

const AuthContext = createContext(null);

export function AuthProvider({children})
{
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=>
    {
        const unsubscribe = onAuthStateChanged(auth, (u)=>
        {
            setUser(u);
            setLoading(false);
        });
        return unsubscribe;
    },[]);

    const signIn = (email, password)=>
    {
        return signInWithEmailAndPassword(auth, email, password);
    }

    const createAccount = (email, password)=>
    {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const logOut = ()=>
    {
        return signOut(auth);
    }

    return(
        <AuthContext.Provider
            value=
            {{
                user, loading, signIn, createAccount, logOut
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth()
{
    return useContext(AuthContext);
}