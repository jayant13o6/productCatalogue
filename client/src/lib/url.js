export function parseQuery(search) {
    const p = new URLSearchParams(search);
    const arr = (k) => (p.get(k)?.split(',').filter(Boolean) ?? []);
    const num = (k) => (p.get(k) ? Number(p.get(k)) : undefined);
    return {
        search: p.get('search') || '',
        categories: arr('categories'),
        brands: arr('brands'),
        colors: arr('colors'),
        sizes: arr('sizes'),
        memories: arr('memories'),
        price_min: num('price_min'),
        price_max: num('price_max'),
        sort_by: p.get('sort_by') || '',
        sort_order: p.get('sort_order') || 'asc',
        page: Number(p.get('page') || 1),
        pageSize: Number(p.get('pageSize') || 15)
    };
}

export function toQuery(state) {
    const p = new URLSearchParams();
    const list = (k, v) => { if (v && v.length) p.set(k, v.join(',')); };
    if (state.search) p.set('search', state.search);
    list('categories', state.categories);
    list('brands', state.brands);
    list('colors', state.colors);
    list('sizes', state.sizes);
    list('memories', state.memories);
    if (state.price_min != null) p.set('price_min', String(state.price_min));
    if (state.price_max != null) p.set('price_max', String(state.price_max));
    if (state.sort_by) p.set('sort_by', state.sort_by);
    if (state.sort_order) p.set('sort_order', state.sort_order);
    if (state.page && state.page !== 1) p.set('page', String(state.page));
    if (state.pageSize && state.pageSize !== 3) p.set('pageSize', String(state.pageSize));
    return p.toString();
}