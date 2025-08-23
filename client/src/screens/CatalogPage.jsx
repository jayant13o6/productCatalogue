import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchCatalog } from '../api';
import SearchBar from '../components/SearchBar';
import Facet from '../components/Facet';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import { parseQuery, toQuery } from '../lib/url';

export default function CatalogPage() {
    const loc = useLocation();
    const navigate = useNavigate();
    const [state, setState] = useState(() => parseQuery(loc.search));
    const [data, setData] = useState({
        products: [], total: 0, facets: {
            categories: [], brands: [], colors: [], sizes: [], memories: []
        }
    })
    const [loading, setLoading] = useState(false);
    useEffect(() => { setState((s) => ({ ...s, ...parseQuery(loc.search) })); }, [loc.search]);
    useEffect(() => {
        async function run() {
            setLoading(true);
            const res = await fetchCatalog(state);
            setData(res.data);
            setLoading(false);
        }
        run();
    }, [JSON.stringify(state)]);
    const update = (patch) => {
        const next = { ...state, ...patch, page: 1 };
        navigate({ pathname: '/', search: toQuery(next) });
    };
    const toggle = (key, value) => {
        const set = new Set(state[key] || []);
        if (set.has(value)) set.delete(value); else set.add(value);
        update({ [key]: Array.from(set) });
    };
    return (
        <>
            <header>
                <div className="container" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <strong>Faceted Catalog</strong>
                    <SearchBar value={state.search || ''} onChange={(v) => update({ search: v })} />
                    <select value={state.sort_by || ''} onChange={(e) => update({ sort_by: e.target.value })}>
                        <option value="">Sort by</option>
                        <option value="price">Price</option>
                        <option value="name">Name</option>
                        {state.search ? <option value="relevance">Relevance</option> : null}
                    </select>
                    <select value={state.sort_order || 'asc'} onChange={(e) => update({ sort_order: e.target.value })}>
                        <option value="asc">Asc</option>
                        <option value="desc">Desc</option>
                    </select>
                </div>
            </header>
            <div className="container grid">
                <aside className="filters">
                    <div className="facets">
                        <Facet
                            title="Categories"
                            items={data?.facets?.categories}
                            selected={state.categories || []}
                            onToggle={(v) => toggle('categories', v)} />
                        <Facet title="Brands" items={data?.facets?.brands} selected={state.brands || []} onToggle={(v) => toggle('brands', v)} />
                        <Facet title="Colors" items={data?.facets?.colors} selected={state.colors || []} onToggle={(v) => toggle('colors', v)} />
                        <Facet title="Sizes" items={data?.facets?.sizes} selected={state.sizes || []} onToggle={(v) => toggle('sizes', v)} />
                        <Facet title="Memory (GB)" items={data?.facets?.memories} selected={state.memories || []} onToggle={(v) => toggle('memories', v)} />
                        <h4>Price</h4>
                        <div className="row">
                            <input
                                type="number"
                                placeholder="Min"
                                value={state.price_min || ''}
                                onChange={(e) => update({ price_min: e.target.value })} />
                            <input
                                type="number"
                                placeholder="Max"
                                value={state.price_max || ''} onChange={(e) => update({ price_max: e.target.value })} /> </div>
                        <div className="row" style={{ marginTop: 8 }}>
                            {data?.facets?.priceBuckets?.map((b) => (
                                <button key={b.label} onClick={() => {
                                    const isGte = String(b.label).startsWith('>=');
                                    const parts = String(b.label).replace('$', '').split('-');
                                    const lo = isGte ? Number(String(b.label).replace('>=', '')) : Number(parts[0]);
                                    const hi = isGte ? undefined : Number(parts[1]);
                                    update({ price_min: lo || 0, price_max: hi });
                                }}>{b.label} ({b.count})</button>
                            ))}
                        </div>
                        <div style={{ marginTop: 10 }}>
                            <button onClick={() => navigate({ pathname: '/', search: '' })}>Clear All</button>
                        </div>
                    </div>
                </aside >
                <main>
                    <div className="active-filters">
                        {state.categories?.map((c) =>
                            <span
                                key={'c' + c}
                                className="chip"
                                onClick={() => toggle('categories', c)}>
                                Category: {c} ✕
                            </span>
                        )}
                        {state.brands?.map((b) =>
                            <span key={'b' + b} className="chip" onClick={() => toggle('brands', b)}>
                                Brand: {b} ✕
                            </span>
                        )}
                        {state.colors?.map((c) =>
                            <span key={'co' + c} className="chip" onClick={() => toggle('colors', c)}>
                                Color: {c} ✕
                            </span>
                        )}
                        {state.sizes?.map((s) =>
                            <span key={'s' + s} className="chip" onClick={() => toggle('sizes', s)}>
                                Size: {s} ✕
                            </span>
                        )}
                        {state.memories?.map((m) =>
                            <span key={'m' + m} className="chip" onClick={() => toggle('memories', m)}>
                                Memory: {m}GB ✕
                            </span>
                        )}
                        {(state.price_min != null || state.price_max != null) && (
                            <span className="chip" onClick={() => update({ price_min: undefined, price_max: undefined })}>
                                Price: {state.price_min ?? 0} - {state.price_max ?? '∞'} ✕
                            </span>
                        )}
                    </div>
                    {loading ? <p>Loading…</p> : null}
                    <div className="products">
                        {data?.products?.map((p) => <ProductCard key={p._id} p={p} />)}
                    </div>
                    <Pagination page={state.page} pageSize={state.pageSize} total={data?.total} onPage={(p) => {
                        const next = { ...state, page: p };
                        navigate({ pathname: '/', search: toQuery(next) });
                    }} />
                </main>
            </div >
        </>
    );
}