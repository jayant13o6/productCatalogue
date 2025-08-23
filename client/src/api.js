import axios from 'axios';
// const serverURL = process.env.REACT_APP_SERVER_URL;
const serverURL = "https://shiny-memory-pqwvxj9p4qp2wpq-5000.app.github.dev"
console.log(serverURL)
export async function fetchCatalog(params) {
    const res = await axios.get(`${serverURL}/product/fetchProducts`, { params });
    return res.data;
}

export async function fetchProduct(id) {
    const res = await axios.get(`${serverURL}/product/fetchProductById/${id}`);
    return res.data;
}