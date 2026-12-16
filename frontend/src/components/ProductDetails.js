
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../App";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        );
        setProduct(response.data);
      } catch (error) {
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h2 className="message">Loading Product...</h2>;
  }

  if (error || !product) {
    return <h2 className="error">{error || "Product Not Found"}</h2>;
  }

  return (
    <div className="details-container">
      <div className="details-info">
        <h1>{product.title}</h1>

        <p><strong>Category:</strong> {product.category}</p>

        <p><strong>Price:</strong> ${product.price.toFixed(2)}</p>

        <p><strong>Rating:</strong> {product.rating.rate} / 5</p>

        <h3>Description</h3>
        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <br />

        <Link to="/" className="back-link">
          Back to Products
        </Link>
      </div>
    </div>
  );
}

export default ProductDetails;
