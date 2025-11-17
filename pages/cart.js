import { useState, useEffect } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  function removeItem(index){
    const newCart = [...cart];
    newCart.splice(index,1);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Carrinho 🛒</h1>

      {cart.length === 0 && <p>Carrinho vazio 😢</p>}

      <ul>
        {cart.map((item,i) => (
          <li key={i}>
            {item.qty}× {item.name} — R$ {(item.price*item.qty).toFixed(2)}
            <button onClick={()=>removeItem(i)} style={{marginLeft:10}}>❌</button>
          </li>
        ))}
      </ul>

      <p><b>Subtotal:</b> R$ {subtotal.toFixed(2)}</p>

      <div style={{ marginTop: 20 }}>
        <button onClick={()=>window.location.href="/"} style={{marginRight:10}}>Continuar Comprando</button>
        {cart.length > 0 && (
          <button onClick={()=>window.location.href="/checkout"}>Finalizar Pedido</button>
        )}
      </div>
    </div>
  );
}
