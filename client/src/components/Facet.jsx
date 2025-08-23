export default function Facet({ title, items, selected, onToggle }) {
    return (
        <div className="facet">
            <h4>{title}</h4>
            <div className="row">
                {items?.map((it, index) => (
                    <label key={index} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <input type="checkbox" checked={selected.includes(it.value)} onChange={() => onToggle(it.value)} />
                        <span>{String(it.value)} ({it.count})</span>
                    </label>
                ))}
            </div>
        </div>
    );
}