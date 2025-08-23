import Product from "../models/Product.js"

// --- Helpers ---
function getList(q, key) {
	const raw = q[key] ?? q[`${key}[]`];
	if (raw == null) return undefined;

	if (Array.isArray(raw)) {
		return raw.map(String).map(s => s.trim()).filter(Boolean);
	}
	return String(raw)
		.split(',')
		.map(s => s.trim())
		.filter(Boolean);
}


function buildFilters(q) {
	const filters = {};

	// Text search (name + description)
	if (q.search) {
		filters.$or = [
			{ name: new RegExp(q.search, 'i') },
			{ description: new RegExp(q.search, 'i') }
		];
	}

	// Use getList to support arrays or comma-strings
	const categories = getList(q, 'categories');
	const brands = getList(q, 'brands');
	const colors = getList(q, 'colors');
	const sizes = getList(q, 'sizes');
	const memoriesList = getList(q, 'memories');

	if (categories?.length) filters.categories = { $in: categories };
	if (brands?.length) filters.brand = { $in: brands };
	if (colors?.length) filters['attributes.color'] = { $in: colors };
	if (sizes?.length) filters['attributes.size'] = { $in: sizes };
	if (memoriesList?.length) filters['attributes.memoryGB'] = { $in: memoriesList.map(Number) };

	// price range
	if (q.price_min != null || q.price_max != null) {
		filters.price = {};
		if (q.price_min != null && q.price_min !== '') filters.price.$gte = Number(q.price_min);
		if (q.price_max != null && q.price_max !== '') filters.price.$lte = Number(q.price_max);
		if (Object.keys(filters.price).length === 0) delete filters.price;
	}

	return filters;
}


function buildSort(query) {
	const sortField = query.sort_by || "createdAt";
	const sortOrder = query.sort_order === "asc" ? 1 : -1;
	return { [sortField]: sortOrder };
}

// --- Controller ---
export const fetchProducts = async (req, res) => {
	try {
		const q = req.query;
		console.log(q)

		// Pagination
		const page = Math.max(1, Number(q.page) || 1);
		const pageSize = Math.min(50, Number(q.pageSize) || 12);
		const skip = (page - 1) * pageSize;

		// Filters + sort
		const filters = buildFilters(q);
		console.log("filteree:", filters)
		const sort = buildSort(q);

		// --- Fetch products ---
		const products = await Product.find(filters)
			.sort(sort)
			.skip(skip)
			.limit(pageSize)
			.lean();

		const total = await Product.countDocuments(filters);

		// --- Facets (counts per filter) ---
		const [categories, brands, colors, sizes, memories, priceBuckets] =
			await Promise.all([
				// Categories
				Product.aggregate([
					{ $match: filters },
					{ $unwind: "$categories" },
					{ $group: { _id: "$categories", count: { $sum: 1 } } },
					{ $project: { value: "$_id", count: 1, _id: 0 } },
					{ $sort: { value: 1 } }
				]),

				// Brands
				Product.aggregate([
					{ $match: filters },
					{ $group: { _id: "$brand", count: { $sum: 1 } } },
					{ $project: { value: "$_id", count: 1, _id: 0 } },
					{ $sort: { value: 1 } }
				]),

				// Colors
				Product.aggregate([
					{ $match: filters },
					{ $group: { _id: "$attributes.color", count: { $sum: 1 } } },
					{ $match: { _id: { $ne: null } } },
					{ $project: { value: "$_id", count: 1, _id: 0 } },
					{ $sort: { value: 1 } }
				]),

				// Sizes
				Product.aggregate([
					{ $match: filters },
					{ $group: { _id: "$attributes.size", count: { $sum: 1 } } },
					{ $match: { _id: { $ne: null } } },
					{ $project: { value: "$_id", count: 1, _id: 0 } },
					{ $sort: { value: 1 } }
				]),

				// Memories
				Product.aggregate([
					{ $match: filters },
					{ $group: { _id: "$attributes.memoryGB", count: { $sum: 1 } } },
					{ $match: { _id: { $ne: null } } },
					{ $project: { value: "$_id", count: 1, _id: 0 } },
					{ $sort: { value: 1 } }
				]),

				// Price Buckets
				Product.aggregate([
					{ $match: filters },
					{
						$bucket: {
							groupBy: "$price",
							boundaries: [0, 50, 100, 250, 500, 1000, 2000, 5000],
							default: ">=5000",
							output: { count: { $sum: 1 } }
						}
					},
					{
						$project: {
							label: {
								$switch: {
									branches: [
										{ case: { $eq: ["$_id", 0] }, then: "0-50" },
										{ case: { $eq: ["$_id", 50] }, then: "50-100" },
										{ case: { $eq: ["$_id", 100] }, then: "100-250" },
										{ case: { $eq: ["$_id", 250] }, then: "250-500" },
										{ case: { $eq: ["$_id", 500] }, then: "500-1000" },
										{ case: { $eq: ["$_id", 1000] }, then: "1000-2000" },
										{ case: { $eq: ["$_id", 2000] }, then: "2000-5000" }
									],
									default: ">=5000"
								}
							},
							count: 1,
							_id: 0
						}
					},
					{ $sort: { label: 1 } }
				])
			]);

		// --- Response ---
		return res.status(200).json({
			success: true,
			message: "Products fetched with facets",
			data: {
				products,
				total,
				page,
				pageSize,
				facets: { categories, brands, colors, sizes, memories, priceBuckets }
			}
		});
	} catch (error) {
		console.error("Error fetching products:", error);
		return res.status(500).json({
			success: false,
			message: "Internal Server Error"
		});
	}
};

export const productById = async (req, res) => {
	try {
		let product = await Product.findById(req.params.id)
		return res.status(200).json({
			success: true,
			data: product
		})
	} catch (error) {
		console.error("error in fethcing product:", error)
		return res.status(500).json({
			success: false,
			message: error
		})
	}
}
export const addNewProduct = async (req, res) => {
	try {
		let newProducts = req.body // array of products in req.body
		if (newProducts?.length > 0) {
			let savedProduct = await Product.insertMany(newProducts)
			return res.status(200).json({
				success: true,
				message: "Inserted successfully"
			})
		}
		else {
			return res.status(200).json({
				success: true,
				message: "No products added"
			})
		}
	} catch (error) {
		console.error("error in adding products:", error)
		return res.status(500).json({
			success: false,
			message: error
		})
	}
}