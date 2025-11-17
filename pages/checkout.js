import { useState } from "react";
import { useRouter } from "next/router";

export default function Checkout() {
  const router = useRouter();
  const [address,setAddress] = useState({ nome:"", rua:"", numero:"", bairro:"", cidade:"", cep:"" });
  const [payment,setPayment] = useState("pix");
  const [card,setCard] = useState({ numero:"", validade:"", cvv:"" });

  function handleSubmit(e){
    e.preventDefault();
    localStorage.setItem("address", JSON.stringify(address));
    localStorage.setItem("payment", payment);
    if(payment==="cartao") localStorage.setItem("card", JSON.stringify(card));
    router.push("/payment");
  }

  return (
    <div style={{padding:20}}>
      <h1>Endereço de Entrega 🏡</h1>

      <form onSubmit={handleSubmit} style={{ maxWidth:400 }}>
        <input placeholder="Nome" required value={address.nome} onChange={e=>setAddress({...address,nome:e.target.value})} style={{width:"100%", marginBottom:5}}/>
        <input placeholder="Rua" required value={address.rua} onChange={e=>setAddress({...address,rua:e.target.value})} style={{width:"100%", marginBottom:5}}/>
        <input placeholder="Número" required value={address.numero} onChange={e=>setAddress({...address,numero:e.target.value})} style={{width:"100%", marginBottom:5}}/>
        <input placeholder="Bairro" required value={address.bairro} onChange={e=>setAddress({...address,bairro:e.target.value})} style={{width:"100%", marginBottom:5}}/>
        <input placeholder="Cidade" required value={address.cidade} onChange={e=>setAddress({...address,cidade:e.target.value})} style={{width:"100%", marginBottom:5}}/>
        <input placeholder="CEP" required value={address.cep} onChange={e=>setAddress({...address,cep:e.target.value})} style={{width:"100%", marginBottom:5}}/>

        <h2>Forma de Pagamento 💳</h2>
        <label>
  <input 
    type="radio" 
    name="payment" 
    value="pix" 
    checked={payment === "pix"} 
    onChange={() => setPayment("pix")} 
  /> 
  Pix
</label><br/>

<label>
  <input 
    type="radio" 
    name="payment" 
    value="cartao" 
    checked={payment === "cartao"} 
    onChange={() => setPayment("cartao")} 
  /> 
  Cartão
</label><br/>

<label>
  <input 
    type="radio" 
    name="payment" 
    value="dinheiro" 
    checked={payment === "dinheiro"} 
    onChange={() => setPayment("dinheiro")} 
  /> 
  Dinheiro
</label>

        {payment==="cartao" && (
          <div style={{marginTop:5}}>
            <input placeholder="Número do cartão" required value={card.numero} onChange={e=>setCard({...card,numero:e.target.value})} style={{width:"100%",marginBottom:5}}/>
            <input placeholder="Validade MM/AA" required value={card.validade} onChange={e=>setCard({...card,validade:e.target.value})} style={{width:"100%",marginBottom:5}}/>
            <input placeholder="CVV" required value={card.cvv} onChange={e=>setCard({...card,cvv:e.target.value})} style={{width:"100%",marginBottom:5}}/>
          </div>
        )}

        <div style={{marginTop:10}}>
          <button type="button" onClick={()=>router.push("/cart")} style={{marginRight:10}}>Voltar ao Carrinho</button>
          <button type="submit">Continuar</button>
        </div>
      </form>
    </div>
  );
}
