import Product from "../models/productModel.js";

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) res.json(product);
    else res.status(404).json({ message: "Product not found" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a product (anyone can access)
export const createProduct = async (req, res) => {
  try {
    const { id, name, price, description, brand, countInStock, image } = req.body;

    // Ensure ID is provided
    if (!id) return res.status(400).json({ message: "Product ID is required" });

    const existingProduct = await Product.findById(id);
    if (existingProduct) return res.status(400).json({ message: "Product ID already exists" });

    const product = new Product({
      _id: id, // use custom ID
      name,
      price,
      description,
      brand,
      countInStock,
      image,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a product (anyone can access)
export const updateProduct = async (req, res) => {
  try {
    const { name, price, description, brand, countInStock, image } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
      if (name !== undefined) product.name = name;
      if (price !== undefined) product.price = price;
      if (description !== undefined) product.description = description;
      if (brand !== undefined) product.brand = brand;
      if (countInStock !== undefined) product.countInStock = countInStock;
      if (image !== undefined) product.image = image;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a product (anyone can access)
export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (deletedProduct) res.json({ message: "Product removed" });
    else res.status(404).json({ message: "Product not found" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
