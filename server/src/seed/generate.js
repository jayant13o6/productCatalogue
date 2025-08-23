import { faker } from '@faker-js/faker';
const brands = ['Acme', 'Globex', 'Umbrella', 'Initech', 'Hooli', 'Soylent'];
const categoriesPool = ['Phones', 'Laptops', 'Accessories', 'Audio', 'Wearables', 'Gaming'];
const colors = ['Black', 'White', 'Blue', 'Red', 'Green', 'Silver', 'Gold', 'Purple'];
const sizes = ['XS', 'S', 'M', 'L', 'XL'];
const memories = [32, 64, 128, 256, 512, 1024];
export function genProduct() {
    const name = faker.commerce.productName();
    const description = faker.commerce.productDescription();
    const price = Number(faker.commerce.price({ min: 50, max: 6000, dec: 0 }));
    const brand = faker.helpers.arrayElement(brands);
    const categories = faker.helpers.arrayElements(categoriesPool, faker.number.int({ min: 1, max: 2 }));
    const attributes = {
        color: faker.helpers.arrayElement(colors),
        size: faker.helpers.arrayElement(sizes),
        memoryGB: faker.helpers.arrayElement(memories),
    };
    const imageUrl = `https://picsum.photos/seed/${faker.string.alphanumeric(8)}/600/400`;
    return { name, description, price, brand, categories, attributes, imageUrl };
}
export function genMany(n = 5) {
    return Array.from({ length: n }, () => genProduct());
}