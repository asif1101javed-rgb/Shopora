const API="https://fakestoreapi.com";
export async function getProducts(){const r=await fetch(`${API}/products`);if(!r.ok)throw new Error("Unable to load products. Please try again.");return r.json();}
export async function getProduct(id){const r=await fetch(`${API}/products/${id}`);if(!r.ok)throw new Error("Product not found.");return r.json();}
export async function getCategories(){const r=await fetch(`${API}/products/categories`);if(!r.ok)throw new Error("Unable to load categories.");return r.json();}
export async function demoLogin(username,password){const r=await fetch(`${API}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username,password})});const d=await r.json().catch(()=>({}));if(!r.ok||!d.token)throw new Error("Demo login failed. Check FakeStore sample credentials.");return d;}
