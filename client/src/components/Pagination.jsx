export default function Pagination({ page, pageSize, total, onPage }) {
    const pages = Math.max(1, Math.ceil(total / pageSize));
    return (
        <div style={{ marginTop: "1rem", display: "flex", gap:"0.5rem"}}>
            <button onClick={() => onPage(1)} disabled={page <= 1}>
                First</button>

            <button onClick={() => onPage(page - 1)} disabled={page <= 1}>
                PrevPage {page} / {pages}
            </button>
            <button onClick={() => onPage(page + 1)} disabled={page >= pages}>
                Next
            </button>
            <button onClick={() => onPage(pages)} disabled={page >= pages}>Last</button></div>);
}