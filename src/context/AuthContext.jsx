import React,{createContext,useContext,useMemo,useState} from "react";
const C=createContext(null),KEY="shopora_demo_profile";
export function AuthProvider({children}){const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem(KEY))||null}catch{return null}});
const login=p=>{const u={name:p.name||p.email.split("@")[0],email:p.email};localStorage.setItem(KEY,JSON.stringify(u));setUser(u)};
const signup=p=>login(p);const logout=()=>{localStorage.removeItem(KEY);setUser(null)};
const value=useMemo(()=>({user,login,signup,logout}),[user]);return <C.Provider value={value}>{children}</C.Provider>}
export const useAuth=()=>useContext(C);
