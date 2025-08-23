# productCatlogue

1. Project Title : Faceted Catalog
2. Project Description : Designed an application focused on a rich product catalog with advanced faceted search and filtering capabilities.
3. Setup Instructions:

        run following commands : 
            1. `git clone https://github.com/jayant13o6/productCatalogue.git`
            2. `cd productCatalog && cd server && npm i`
            3. `touch .env`  /* this will create an .env file in server folder*/
            4.  create a database in MongoDB Atlas and paste the url in the .env file as value of `MONGO_URI` 
            5.  generate DB by : `npm run seed`
            6.  `npm run dev`
            7. open new terminal and run : `cd client && npm start && npm i`
            this will start new website in new tab
4. Technology Stack: 
    Frontend : React js
    Backend : Nodejs, Express
    Database : MongoDB Cloud
5. Data Model Design : 
    
        Product schema : 
        const productSchema = new mongoose.Schema({
            name: String,
            description: String,
            price: Number,
            imageUrl: String,
            categories: [String],
            brand: String,
            attributes: {
            color: String,
            size: String,
            memoryGB: Number
            }
        }, { timestamps: true });

6.  Search & Filtering Logic:  
    
        Faceted Filtering :
            Filters applied via a single $match stage (categories, brands, colors, sizes, memories, price range).
            Then $facet splits the result into:
            products → paginated product list
            facets → counts per category/brand/color/etc.
            total → overall count

        Pagination & Sorting:
            Pagination via $skip and $limit.

        Sorting options:
            By price
            By name