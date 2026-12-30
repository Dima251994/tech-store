import { useEffect, useState } from "react";
import type { Product } from "../../types/product";

import "./AdminProductsPage.css";

const AdminProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Product | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isCreating, setIsCreating] = useState(false);
  const [newProduct, setNewProduct] = useState<Omit<Product, "id">>({
    name: "",
    description: "",
    price: 0,
    category: "",
    image: "",
    inStock: true,
    stockQuantity: 0,
    specifications: {},
  });
  //Стани для специфікацій
  const [specKey, setSpecKey] = useState("");
  const [specValue, setSpecValue] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(
          "http://localhost:5000/api/admin/products",
          {
            credentials: "include",
          },
        );

        if (!response.ok) {
          throw new Error("Не вдалося завантажити товари");
        }

        const data: Product[] = await response.json();
        setProducts(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Сталася невідома помилка",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Ти справді хочеш видалити цей товар?");

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/products/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      if (!response.ok) {
        throw new Error("Не вдалося видалити товар");
      }

      setProducts((prevProducts) =>
        prevProducts.filter((product) => product.id !== id),
      );
    } catch (error) {
      console.error(error);
      alert(
        error instanceof Error ? error.message : "Сталася невідома помилка",
      );
    }
  };

  const handleUpdate = async () => {
    if (!formData || !editingProductId) return;

    const { id, ...updatedProduct } = formData;

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/products/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(updatedProduct),
        },
      );

      if (!response.ok) {
        throw new Error("Не вдалося оновити товар");
      }

      setProducts((prevProducts) =>
        prevProducts.map((product) => (product.id === id ? formData : product)),
      );

      setEditingProductId(null);
      setFormData(null);
    } catch (error) {
      console.error(error);
      alert(
        error instanceof Error ? error.message : "Сталася невідома помилка",
      );
    }
  };

  const handleCreate = async () => {
    if (
      !newProduct.name.trim() ||
      !newProduct.description.trim() ||
      !newProduct.category.trim() ||
      !newProduct.image.trim() ||
      !Number.isFinite(newProduct.price) ||
      newProduct.price <= 0 ||
      !Number.isInteger(newProduct.stockQuantity) ||
      newProduct.stockQuantity < 0
    ) {
      alert("Перевір правильність заповнення всіх полів");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/admin/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(newProduct),
      });

      if (!response.ok) {
        throw new Error("Не вдалося додати товар");
      }

      const createdProduct: Product = await response.json();

      setProducts((prevProducts) => [...prevProducts, createdProduct]);

      setIsCreating(false);
      setNewProduct({
        name: "",
        description: "",
        price: 0,
        category: "",
        image: "",
        inStock: true,
        stockQuantity: 0,
        specifications: {},
      });

      setSpecKey("");
      setSpecValue("");
    } catch (error) {
      console.error(error);
      alert(
        error instanceof Error ? error.message : "Сталася невідома помилка",
      );
    }
  };

  const editingProduct = products.find(
    (product) => product.id === editingProductId,
  );

  if (isLoading) {
    return <p>Завантаження товарів...</p>;
  }

  if (error) {
    return <p>Помилка: {error}</p>;
  }

  return (
    <div className="admin-page">
      <h1 className="admin-title">Керування товарами</h1>

      <button
        className="add-product-button"
        onClick={() => {
          setIsCreating(true);
          setNewProduct({
            name: "",
            description: "",
            price: 0,
            category: "",
            image: "",
            inStock: true,
            stockQuantity: 0,
            specifications: {},
          });
        }}
      >
        Додати товар
      </button>

      {/* Форма для додавання товару*/}
      {isCreating && (
        <form className="product-form create-product-form">
          <h2>Додавання нового товару</h2>

          <label>
            Назва:
            <input
              type="text"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  name: e.target.value,
                })
              }
            />
          </label>

          <label>
            Ціна:
            <input
              type="number"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  price: Number(e.target.value),
                })
              }
            />
          </label>
          <label>
            Опис:
            <textarea
              value={newProduct.description}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  description: e.target.value,
                })
              }
            />
          </label>

          <label>
            Категорія:
            <input
              type="text"
              value={newProduct.category}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  category: e.target.value,
                })
              }
            />
          </label>

          <label>
            Посилання на зображення:
            <input
              type="text"
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  image: e.target.value,
                })
              }
            />
          </label>

          <label>
            Кількість на складі:
            <input
              type="number"
              min="0"
              value={newProduct.stockQuantity}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  stockQuantity: Number(e.target.value),
                })
              }
            />
          </label>

          <label>
            <input
              type="checkbox"
              checked={newProduct.inStock}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  inStock: e.target.checked,
                })
              }
            />
            Є в наявності
          </label>
          <label>
            Назва характеристики:
            <input
              type="text"
              value={specKey}
              onChange={(e) => setSpecKey(e.target.value)}
              placeholder="Наприклад: processor"
            />
          </label>

          <label>
            Значення характеристики:
            <input
              type="text"
              value={specValue}
              onChange={(e) => setSpecValue(e.target.value)}
              placeholder="Наприклад: Intel Core i7"
            />
          </label>
          <button
            className="form-secondary-button"
            type="button"
            onClick={() => {
              if (!specKey.trim() || !specValue.trim()) return;

              setNewProduct({
                ...newProduct,
                specifications: {
                  ...newProduct.specifications,
                  [specKey.trim()]: specValue.trim(),
                },
              });

              setSpecKey("");
              setSpecValue("");
            }}
          >
            Додати характеристику
          </button>
          <ul>
            {Object.entries(newProduct.specifications ?? {}).map(
              ([key, value]) => (
                <li key={key}>
                  {key}: {value}
                </li>
              ),
            )}
          </ul>
          <button
            className="form-primary-button"
            type="button"
            onClick={handleCreate}
          >
            Створити товар
          </button>
          <button
            className="form-cancel-button"
            type="button"
            onClick={() => {
              setIsCreating(false);
              setSpecKey("");
              setSpecValue("");
            }}
          >
            Скасувати
          </button>
        </form>
      )}

      {editingProduct && formData && (
        <form className="product-form edit-product-form">
          <h2>Редагування товару</h2>

          <label>
            Назва:
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
            />
          </label>

          <label>
            Ціна:
            <input
              type="number"
              value={formData.price}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  price: Number(e.target.value),
                })
              }
            />
          </label>

          <button
            className="form-cancel-button"
            type="button"
            onClick={() => {
              setEditingProductId(null);
              setFormData(null);
            }}
          >
            Скасувати
          </button>
          <button
            className="form-primary-button"
            type="button"
            onClick={handleUpdate}
          >
            Зберегти зміни
          </button>
        </form>
      )}

      {products.map((product) => (
        <div key={product.id} className="admin-product-card">
          <img src={product.image} alt={product.name} width="100" />

          <h3>{product.name}</h3>

          <p>Ціна: {product.price.toLocaleString("uk-UA")} грн</p>

          <p>Категорія: {product.category}</p>

          <p>Залишок: {product.stockQuantity}</p>

          <p>
            Наявність: {product.inStock ? "В наявності" : "Немає в наявності"}
          </p>
          <div className="admin-product-actions">
            <button
              className="edit-button"
              onClick={() => {
                setEditingProductId(product.id);
                setFormData({
                  ...product,
                  specifications: product.specifications
                    ? { ...product.specifications }
                    : product.specifications,
                });
              }}
            >
              Редагувати
            </button>
            <button
              className="delete-button"
              onClick={() => handleDelete(product.id)}
            >
              Видалити
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminProductsPage;
