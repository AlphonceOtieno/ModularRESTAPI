const products = [
  { id: '1', name: 'Modular Keyboard', price: 129.99, inStock: true },
  { id: '2', name: 'Wireless Mouse', price: 49.99, inStock: true }
];

const getAllProducts = (req, res) => {
  res.status(200).json({
    status: 'success',
    results: products.length,
    data: { products }
  });
};

const getProduct = (req, res) => {
  const product = products.find((item) => item.id === req.params.id);
  if (!product) {
    return res.status(404).json({
      status: 'fail',
      message: `Product with id ${req.params.id} not found`
    });
  }

  res.status(200).json({
    status: 'success',
    data: { product }
  });
};

const createProduct = (req, res) => {
  const { name, price, inStock = true } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({
      status: 'fail',
      message: 'Please provide name and price for the new product'
    });
  }

  const newProduct = {
    id: `${products.length + 1}`,
    name,
    price,
    inStock
  };

  products.push(newProduct);
  res.status(201).json({
    status: 'success',
    data: { product: newProduct }
  });
};

const updateProduct = (req, res) => {
  const product = products.find((item) => item.id === req.params.id);
  if (!product) {
    return res.status(404).json({
      status: 'fail',
      message: `Product with id ${req.params.id} not found`
    });
  }

  const { name, price, inStock } = req.body;
  if (name) product.name = name;
  if (price !== undefined) product.price = price;
  if (inStock !== undefined) product.inStock = inStock;

  res.status(200).json({
    status: 'success',
    data: { product }
  });
};

const deleteProduct = (req, res) => {
  const productIndex = products.findIndex((item) => item.id === req.params.id);
  if (productIndex === -1) {
    return res.status(404).json({
      status: 'fail',
      message: `Product with id ${req.params.id} not found`
    });
  }

  products.splice(productIndex, 1);
  res.status(204).json({
    status: 'success',
    data: null
  });
};

module.exports = {
  getAllProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};
