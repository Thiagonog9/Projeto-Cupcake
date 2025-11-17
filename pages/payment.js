import { useEffect, useState } from "react";

export default function Payment() {
  const [cart,setCart] = useState([]);
  const [address,setAddress] = useState(null);
  const [payment,setPayment] = useState("");
  const [card,setCard] = useState(null);
  const [orderNumber,setOrderNumber] = useState(null);

  useEffect(()=>{
    setCart(JSON.parse(localStorage.getItem("cart")||"[]"));
    setAddress(JSON.parse(localStorage.getItem("address")||"{}"));
    setPayment(localStorage.getItem("payment")||"");
    setCard(JSON.parse(localStorage.getItem("card")||"{}"));
    setOrderNumber(Math.floor(100000 + Math.random()*900000));
  },[]);

  const total = cart.reduce((acc,item)=>acc+item.price*item.qty,0);

  function finishOrder(){
    localStorage.clear();
    alert('Pedido confirmado! 🎉');
    window.location.href="/";
  }

  if(!address) return <p>Carregando...</p>;

  return (
    <div style={{padding:20}}>
      <h1>Confirmação do Pedido ✔</h1>
      <p><b>Número do Pedido:</b> #{orderNumber}</p>

      <h3>Endereço de Entrega:</h3>
      <p>{address.nome}</p>
      <p>{address.rua}, {address.numero}</p>
      <p>{address.bairro}</p>
      <p>{address.cidade} – CEP {address.cep}</p>

      <h3>Forma de Pagamento:</h3>
      <p>{payment.toUpperCase()}</p>
      {payment==="cartao" && card && (
        <p>Cartão: **** **** **** {card.numero.slice(-4)}</p>
      )}

      <h3>Itens:</h3>
      <ul>
        {cart.map((item,i)=>(
          <li key={i}>{item.qty}× {item.name} — R$ {(item.price*item.qty).toFixed(2)}</li>
        ))}
      </ul>

      <h2>Total: R$ {total.toFixed(2)}</h2>

      <div style={{marginTop:20}}>
        <button onClick={()=>window.location.href="/"} style={{marginRight:10}}>Continuar Comprando</button>
        <button onClick={finishOrder} style={{padding:12,background:"green",color:"white"}}>Finalizar Pedido</button>
      </div>
    </div>
  );
}