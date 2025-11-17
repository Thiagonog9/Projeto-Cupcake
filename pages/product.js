import { useRouter } from "next/router";
import { useState } from "react";

const data = {
  chocolate: { nome: "Cupcake de Chocolate", preco: 8.0, img: "https://s2-casavogue.glbimg.com/mNrNrx8_XLOvXoQPEqaYTWvZYuY=/0x0:2953x1969/600x0/smart/filters:gifv():strip_icc()/i.s3.glbimg.com/v1/AUTH_d72fd4bf0af74c0c89d27a5a226dbbf8/internal_photos/bs/2022/K/A/gEAHBlTbe2PpCTIcucuw/cupcake-de-ganache-foto-divulgacao.jpg" },
  baunilha: { nome: "Cupcake de Baunilha", preco: 7.5, img: "https://png.pngtree.com/png-clipart/20250420/original/pngtree-delicious-vanilla-cupcake-with-colorful-sprinkles-and-creamy-frosting-a-sweet-png-image_20749372.png" },
  redvelvet: { nome: "Cupcake Red Velvet", preco: 9.0, img: "https://www.rainbownourishments.com/wp-content/uploads/2023/02/vegan-red-velvet-cupcakes-1.jpg" }
};

export default function Product() {
  const router = useRouter();
  const { id } = router.query;
  const [qty, setQty] = useState(1);

  if (!id || !data[id]) return <p>Carregando...</p>;

  const cupcake = data[id];

  function addToCart() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ name: cupcake.nome, price: cupcake.preco, qty });
    localStorage.setItem("cart", JSON.stringify(cart));
    router.push("/cart");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Detalhes do Cupcake 🍰</h1>
      <img src={cupcake.img} width="180" />
      <p><b>Sabor:</b> {cupcake.nome}</p>
      <p><b>Preço:</b> R$ {cupcake.preco.toFixed(2)}</p>

      <label>Quantidade:</label><br/>
      <input type="number" min="1" value={qty} onChange={(e) => setQty(Number(e.target.value))} style={{ width: 60, marginTop: 10 }}/>

      <br/>
      <button onClick={addToCart} style={{ marginTop: 20 }}>Adicionar ao Carrinho</button>
    </div>
  );
}

