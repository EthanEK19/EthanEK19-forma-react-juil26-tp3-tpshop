import './App.css';
import { useEffect, useState } from 'react';
import { Route, Routes, BrowserRouter } from "react-router-dom"
import Navigation from "./Router";
import Cart from './cart/Cart';
import Produit from './produit/Produit';
import "./App.css";

/*Cart Element
CItem:
  id:int,
  units: int,
*/

function App() {

  /*Déclartion variables*/
  const [cart, setCart] = useState([

]);
  const [cartLenght, setCartLenght] = useState(0);

  /*Actions*/

  function isItemInCart(itemId) {
    const tmpResult = cart.filter((cItem) => cItem.id === itemId);
    return tmpResult.length > 0;
  }

  function editItemInCart(itemId, deltaUnits) {
    console.log("ICI",itemId,deltaUnits,isItemInCart(itemId));
    
    const tmpCart = (isItemInCart(itemId)) ?
      cart.map((cItem) => (cItem.id === itemId) ? { ...cItem, "units": cItem.units + deltaUnits } : cItem).filter((cItem) => (cItem.units > 0))
      :
      (deltaUnits > 0) ? [...cart, {"id":itemId,units:1}] : [...cart]
    setCart(tmpCart);
    console.log(cart);
  }

  /**/
  useEffect(() => {
    //Nombre d'articles
    const nbArticle = cart.reduce((total, item) => total + item.units, 0);
    setCartLenght(nbArticle);
  }, [cart]
  );

  return (

    <BrowserRouter>
      <div className="App">

        <h1 className='tour'> Mobile Shopping ! </h1>

        <Navigation cartLenght={cartLenght} />

          <Routes>
            <Route index element={<Produit editItemInCart={editItemInCart} />} />
            <Route path="cart" element={<Cart cart={cart} editItemInCart={editItemInCart} />} />
          </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
