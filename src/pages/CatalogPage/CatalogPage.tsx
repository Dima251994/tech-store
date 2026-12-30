import ProductCard from "../../components/ProductCard/ProductCard";
import type { Product } from "../../types/product";
import "./CatalogPage.css";
import categories from "../../data/categories";
import { useState, useEffect } from "react";

function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sortOption, setSortOption] = useState<string>("default");

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, minPrice, maxPrice, sortOption]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("http://localhost:5000/api/products");

        if (!response.ok) {
          throw new Error("Не вдалося завантажити товари");
        }

        const data: Product[] = await response.json();
        setProducts(data);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Сталася помилка");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products
    .filter(
      (product) =>
        selectedCategory === null || product.category === selectedCategory,
    )
    .filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .filter((product) => {
      if (minPrice === null && maxPrice === null) {
        return true;
      }
      if (minPrice !== null && product.price < minPrice) {
        return false;
      }
      if (maxPrice !== null && product.price > maxPrice) {
        return false;
      }
      return true;
    });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "price-asc") {
      return a.price - b.price; // Від дешевих до дорогих
    }
    if (sortOption === "price-desc") {
      return b.price - a.price; // Від дорогих до дешевих
    }
    if (sortOption === "name-asc") {
      return a.name.localeCompare(b.name, "uk"); // За алфавітом (А-Я)
    }
    if (sortOption === "name-desc") {
      return b.name.localeCompare(a.name, "uk"); // За алфавітом (Я-А)
    }
    return 0;
  });

  const isPriceRangeInvalid =
    minPrice !== null && maxPrice !== null && minPrice > maxPrice;

  // For pagination
  const productsPerPage = 3;
  const totalPages = Math.max(
    1,
    Math.ceil(sortedProducts.length / productsPerPage),
  );

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(startIndex, endIndex);

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    console.log(`Selected category: ${category}`);
  };

  if (isLoading) return <p>Завантаження товарів...</p>;
  if (error) return <p>Помилка: {error}</p>;

  return (
    <main className="main-content">
      <section className="catalog-intro">
        <h2>Ласкаво просимо до TechStore</h2>
        <p>
          Тут ви можете знайти найкращі технології для вашого дому та роботи.
        </p>
      </section>

      <section className="catalog-controls">
        <div className="categories-list">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={
                selectedCategory === category
                  ? "category-button active"
                  : "category-button"
              }
            >
              {category}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className={
              selectedCategory === null
                ? "category-button active"
                : "category-button"
            }
          >
            Усі товари
          </button>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Пошук товарів..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <input
            type="number"
            placeholder="Мінімальна ціна"
            min="0"
            value={minPrice ?? ""}
            onChange={(e) =>
              setMinPrice(e.target.value ? Number(e.target.value) : null)
            }
          />

          <input
            type="number"
            placeholder="Максимальна ціна"
            min="0"
            value={maxPrice ?? ""}
            onChange={(e) =>
              setMaxPrice(e.target.value ? Number(e.target.value) : null)
            }
          />

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="default">За замовчуванням</option>
            <option value="price-asc">Ціна: від низької до високої</option>
            <option value="price-desc">Ціна: від високої до низької</option>
            <option value="name-asc">Назва: від А до Я</option>
            <option value="name-desc">Назва: від Я до А</option>
          </select>
        </div>
      </section>

      {isPriceRangeInvalid && (
        <p className="filter-error">
          Мінімальна ціна не може бути більшою за максимальну
        </p>
      )}

      <ul className="products-list">
        {currentProducts.length > 0 ? (
          currentProducts.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))
        ) : (
          <li className="empty-products">
            Товарів по вашому запиту не знайдено
          </li>
        )}
      </ul>

      <div className="pagination">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Попередня
        </button>

        <span>
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Наступна
        </button>
      </div>
    </main>
  );
}

export default CatalogPage;
