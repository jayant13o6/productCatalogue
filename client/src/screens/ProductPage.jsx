import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProduct } from '../api';
export default function ProductPage() {
    const { id } = useParams();
    const [p, setP] = useState(null);
    useEffect(() => {
        if (id) {
            let response = fetchProduct(id).then((res) => {
                setP(res?.data)
            })
        }
    }, [id]);
    if (!p) return <div className="container"><p>Loading…</p></div>;
    return (
        <div className="container">
            <p><Link to="/">← Back</Link></p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <img src={p?.imageUrl} alt={p?.name} style={{ width: '100%', borderRadius: 12 }} />
                <div>
                    <h1>{p?.name}</h1>
                    <h2>₹ {p?.price?.toLocaleString()}</h2>
                    <p>{p?.description}</p>
                    <p><strong>Brand:</strong> {p?.brand}</p>
                    <p><strong>Categories:</strong> {p?.categories?.join(', ')}</p>
                    <p><strong>Attributes:</strong> {Object.entries(p?.attributes || {}).map(([k, v]) => `${k}: ${v}`).join(', ') || '—'}</p>
                </div>
            </div>
        </div>
    );
}