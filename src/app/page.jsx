"use client";

import { useState, useEffect } from "react";
import Header from "../components/Header/Header.jsx";
import { productsData } from "../data/products.js";
import ProductCard from "../components/ProductCard/ProductCard.jsx";

export default function HomePage() {
  const [header, setHeader] = useState({
    title: "🛒 Loja de Eletrônicos",
    subtitle: "Os melhores produtos com os melhores preços!",
    totalProducts: 4,
  });

  const [products, setProducts] = useState([]);
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    // Simular carregamento (opcional - pode ser síncrono)
    setProducts(productsData);
  }, []);

  // Atualizar contador automaticamente quando produtos mudarem
  useEffect(() => {
    setProductCount(products.length);
  }, [products]);

  return (
    <div>
      <Header
        title={header.title}
        subtitle={header.subtitle}
        totalProducts={header.totalProducts}
      />
      <h1>Total de produtos: {productCount}</h1>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
