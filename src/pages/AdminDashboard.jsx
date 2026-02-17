import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { comprehensiveProducts } from "../data/productsData";
import { setProducts, updateFilteredProducts } from "../redux/Slices/CartSlice";
import { Plus, Trash2, Edit, Package, ShoppingCart, Users, DollarSign } from "lucide-react";
import toast from "react-hot-toast";
import { formatPrice, convertToINR } from "../utils/currency";

const AdminDashboard = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { products } = useSelector((state) => state.products);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [productsList, setProductsList] = useState(products.data || comprehensiveProducts);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "electronics",
    image: "",
  });

  useEffect(() => {
    if (!isAuthenticated || user?.email !== "admin@rgjbd-commerce.com") {
      toast.error("Admin access required");
      navigate("/");
      return;
    }
    setProductsList(products.data || comprehensiveProducts);
  }, [isAuthenticated, user, navigate, products]);

  const handleAddProduct = () => {
    if (
      !newProduct.title ||
      !newProduct.price ||
      !newProduct.description ||
      !newProduct.image
    ) {
      toast.error("Please fill all fields");
      return;
    }

    const product = {
      id: productsList.length + 1,
      ...newProduct,
      price: parseFloat(newProduct.price),
      rating: { rate: 4.5, count: 0 },
    };

    const updated = [...productsList, product];
    setProductsList(updated);
    dispatch(setProducts(updated));
    dispatch(updateFilteredProducts(updated));
    setNewProduct({
      title: "",
      price: "",
      description: "",
      category: "electronics",
      image: "",
    });
    setShowAddForm(false);
    toast.success("Product added successfully!");
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const updated = productsList.filter((p) => p.id !== id);
      setProductsList(updated);
      dispatch(setProducts(updated));
      dispatch(updateFilteredProducts(updated));
      toast.success("Product deleted successfully!");
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setNewProduct({
      title: product.title,
      price: product.price.toString(),
      description: product.description,
      category: product.category,
      image: product.image,
    });
    setShowAddForm(true);
  };

  const handleUpdateProduct = () => {
    const updated = productsList.map((p) =>
      p.id === editingProduct.id
        ? {
            ...p,
            ...newProduct,
            price: parseFloat(newProduct.price),
          }
        : p
    );
    setProductsList(updated);
    dispatch(setProducts(updated));
    dispatch(updateFilteredProducts(updated));
    setShowAddForm(false);
    setEditingProduct(null);
    setNewProduct({
      title: "",
      price: "",
      description: "",
      category: "electronics",
      image: "",
    });
    toast.success("Product updated successfully!");
  };

  // Mock stats
  const stats = {
    totalProducts: productsList.length,
    totalOrders: 1247,
    totalUsers: 856,
    totalRevenue: 45678,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Products</p>
                <p className="text-2xl font-bold">{stats.totalProducts}</p>
              </div>
              <Package className="w-12 h-12 text-blue-500" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Orders</p>
                <p className="text-2xl font-bold">{stats.totalOrders}</p>
              </div>
              <ShoppingCart className="w-12 h-12 text-green-500" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Users</p>
                <p className="text-2xl font-bold">{stats.totalUsers}</p>
              </div>
              <Users className="w-12 h-12 text-purple-500" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Revenue</p>
                <p className="text-2xl font-bold">{formatPrice(stats.totalRevenue)}</p>
              </div>
              <DollarSign className="w-12 h-12 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Add Product Button */}
        <div className="mb-6">
          <button
            onClick={() => {
              setShowAddForm(!showAddForm);
              setEditingProduct(null);
              setNewProduct({
                title: "",
                price: "",
                description: "",
                category: "electronics",
                image: "",
              });
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            {showAddForm ? "Cancel" : "Add New Product"}
          </button>
        </div>

        {/* Add/Edit Product Form */}
        {showAddForm && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-bold mb-4">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-2">Product Title</label>
                <input
                  type="text"
                  value={newProduct.title}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, title: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-2"
                  placeholder="Product name"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Price (USD - will be converted to INR)</label>
                <input
                  type="number"
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-2"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Category</label>
                <select
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, category: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-2"
                >
                  <option value="electronics">Electronics</option>
                  <option value="men's clothing">Men's Clothing</option>
                  <option value="women's clothing">Women's Clothing</option>
                  <option value="jewelery">Jewelry</option>
                  <option value="home & kitchen">Home & Kitchen</option>
                  <option value="sports & outdoors">Sports & Outdoors</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-2">Image URL</label>
                <input
                  type="url"
                  value={newProduct.image}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, image: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-2"
                  placeholder="https://..."
                />
              </div>
              <div className="md:col-span-2">
                <label className="block font-semibold mb-2">Description</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, description: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-2 h-24"
                  placeholder="Product description"
                />
              </div>
            </div>
            <button
              onClick={editingProduct ? handleUpdateProduct : handleAddProduct}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold"
            >
              {editingProduct ? "Update Product" : "Add Product"}
            </button>
          </div>
        )}

        {/* Products List */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">All Products</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Image
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {productsList.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-16 h-16 object-contain"
                      />
                    </td>
                    <td className="px-6 py-4 font-medium">{product.title}</td>
                    <td className="px-6 py-4 text-gray-600">{product.category}</td>
                    <td className="px-6 py-4 font-semibold">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
