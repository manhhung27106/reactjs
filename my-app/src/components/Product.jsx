function Product({ name, price }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p style={{ color: "red" }}>{price.toLocaleString()} VND</p>
    </div>
  );
}

export default function ProductList() {
  return (
    <>
      <Product name="Laptop" price={15000000} />
      <Product name="Phone" price={8000000} />
    </>
  );
}