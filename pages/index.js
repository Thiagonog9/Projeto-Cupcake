export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Loja de Cupcakes 🍰</h1>
      <h3>Escolha seu cupcake:</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>
          <a href="/product?id=chocolate">
            <img src="https://s2-casavogue.glbimg.com/mNrNrx8_XLOvXoQPEqaYTWvZYuY=/0x0:2953x1969/600x0/smart/filters:gifv():strip_icc()/i.s3.glbimg.com/v1/AUTH_d72fd4bf0af74c0c89d27a5a226dbbf8/internal_photos/bs/2022/K/A/gEAHBlTbe2PpCTIcucuw/cupcake-de-ganache-foto-divulgacao.jpg" width="160" />
            <p>Cupcake de Chocolate – R$ 8,00</p>
          </a>
        </li>
        <li>
          <a href="/product?id=baunilha">
            <img src="https://png.pngtree.com/png-clipart/20250420/original/pngtree-delicious-vanilla-cupcake-with-colorful-sprinkles-and-creamy-frosting-a-sweet-png-image_20749372.png" width="120" />
            <p>Cupcake de Baunilha – R$ 7,50</p>
          </a>
        </li>
        <li>
          <a href="/product?id=redvelvet">
            <img src="https://www.rainbownourishments.com/wp-content/uploads/2023/02/vegan-red-velvet-cupcakes-1.jpg" width="120" />
            <p>Cupcake Red Velvet – R$ 9,00</p>
          </a>
        </li>
      </ul>
    </div>
  );
}


