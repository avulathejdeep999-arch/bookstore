import "./index.css";
import CartItemComp from "../CartItemComp";
import Header from "../Header";
import CartContext from "../../context/CartContext";
import { useContext } from "react";
const Cart = () => {
  const { cartList } = useContext(CartContext);
  console.log(cartList);
  return (
    <div>
      <Header />
      <h1>Cart Items</h1>
      <ul className="cart-cont">
        {cartList.map((eachObj) => (
          <CartItemComp key={eachObj.Id} cartItemDetails={eachObj} />
        ))}
      </ul>
    </div>
  );
};
export default Cart;
