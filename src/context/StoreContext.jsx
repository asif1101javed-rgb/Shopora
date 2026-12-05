import React,{createContext,useContext,useEffect,useMemo,useState} from "react";
import {getProducts} from "../api/products";
const C=createContext(null);const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
export function StoreProvider({children}){const [products,setProducts]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState("");
const [cart,setCart]=useState(()=>read("shopora_cart",[])),[wishlist,setWishlist]=useState(()=>read("shopora_wishlist",[]));
useEffect(()=>{let live=true;getProducts().then(x=>{if(live)setProducts(x)}).catch(e=>{if(live)setError(e.message)}).finally(()=>{if(live)setLoading(false)});return()=>{live=false}},[]);
useEffect(()=>localStorage.setItem("shopora_cart",JSON.stringify(cart)),[cart]);useEffect(()=>localStorage.setItem("shopora_wishlist",JSON.stringify(wishlist)),[wishlist]);
const addToCart=(p,n=1)=>setCart(old=>old.some(x=>x.id===p.id)?old.map(x=>x.id===p.id?{...x,quantity:x.quantity+n}:x):[...old,{...p,quantity:n}]);
const updateQuantity=(id,n)=>setCart(old=>n<1?old.filter(x=>x.id!==id):old.map(x=>x.id===id?{...x,quantity:n}:x));
const removeFromCart=id=>setCart(old=>old.filter(x=>x.id!==id));
const toggleWishlist=p=>setWishlist(old=>old.some(x=>x.id===p.id)?old.filter(x=>x.id!==p.id):[...old,p]);
const isWishlisted=id=>wishlist.some(x=>x.id===id),cartCount=cart.reduce((s,x)=>s+x.quantity,0),subtotal=cart.reduce((s,x)=>s+x.price*x.quantity,0);
const value=useMemo(()=>({products,loading,error,cart,wishlist,cartCount,subtotal,addToCart,updateQuantity,removeFromCart,toggleWishlist,isWishlisted}),[products,loading,error,cart,wishlist,cartCount,subtotal]);
return <C.Provider value={value}>{children}</C.Provider>}
export const useStore=()=>useContext(C);
