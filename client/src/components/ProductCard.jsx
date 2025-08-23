import { Link } from 'react-router-dom';
const ProductCard = ({ p }) => {
    return (
        <div className="card">
            <img src={p.imageUrl} alt={p.name} loading="lazy" />
            <div className="meta">
                <div style={{ fontWeight: 600 }}>{p.name}</div>
                <div>₹ {p.price.toLocaleString()}</div>
                <div className="row">
                    {p.categories.slice(0, 3).map((c) => <span key={c} className="badge">{c}</span>)}
                    <span className="badge">{p.brand}</span>
                </div>
                <Link to={`/product/${p._id}`}>View</Link>
            </div>
        </div>
    );
}
export default ProductCard