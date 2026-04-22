function KitCard({ title, price }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{title}</h3>
      <p>Price: ₹{price}</p>
      <button>Sponsor</button>
    </div>
  );
}

export default KitCard;