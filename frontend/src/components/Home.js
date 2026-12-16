
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { CartContext } from "../App";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [newCategory, setNewCategory] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "https://fakestoreapi.com/products"
        );

        const categoryResponse = await axios.get(
          "https://fakestoreapi.com/products/categories"
        );

        setProducts(response.data);
        setCategories(categoryResponse.data);
      } catch (error) {
        setError("Unable to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Add Product to MongoDB
  const addProduct = async (e) => {
    e.preventDefault();

    if (!name.trim() || !price || !newCategory.trim()) {
      alert("Please fill all the fields");
      return;
    }

    if (Number(price) <= 0) {
      alert("Enter a valid price");
      return;
    }

    const newProduct = {
      productId: Date.now(),
      name: name.trim(),
      price: Number(price),
      category: newCategory.trim()
    };

    try {
      const response = await axios.post(
        "http://localhost:5001/products",
        newProduct
      );

      setProducts((previous) => [
        ...previous,
        {
          id: newProduct.productId,
          title: newProduct.name,
          price: newProduct.price,
          category: newProduct.category,
          description: "User added product"
        }
      ]);

      setName("");
      setPrice("");
      setNewCategory("");

      alert("Product saved successfully in MongoDB!");
    } catch (error) {
      console.log("Product save error:", error.response?.data || error.message);
      alert("Unable to save product in MongoDB.");
    }
  };

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (loading) return <h2>Loading Products...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="home-container">
      <h1 className="page-title">Our Products</h1>

      <h2>Add New Product</h2>

      <form onSubmit={addProduct} className="filters">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Product Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Product Category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />

        <button type="submit">Add Product</button>
      </form>

      <h2>Product List</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Search Products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {[...new Set([...categories, ...products.map(p => p.category)])].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <Link
              to={`/product/${product.id}`}
              className="product-link"
            >
              <h3>{product.title.split(" ").slice(0, 3).join(" ")}</h3>
            </Link>

            <p className="price">
              Price: ${product.price.toFixed(2)}
            </p>

            <p>Category: {product.category}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p>No Products Found.</p>
      )}
    </div>
  );
}

export default Home;
