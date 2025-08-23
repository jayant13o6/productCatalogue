import { useEffect, useMemo, useState } from 'react';

export default function SearchBar({ value, onChange }) {
    const [local, setLocal] = useState(value);
    const debounced = useMemo(() => {
        let t;
        return (v) => { clearTimeout(t); t = setTimeout(() => onChange(v), 400); };
    }, [onChange]);
    useEffect(() => { setLocal(value); }, [value]);
    return (
        <input type="search" placeholder="Search products..." value={local}
            onChange={(e) => { setLocal(e.target.value); debounced(e.target.value); }} />
    );
}

