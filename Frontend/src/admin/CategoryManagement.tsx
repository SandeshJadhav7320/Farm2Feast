
import React, { useEffect, useState } from "react";

const API_URL = "https://farm2feast.onrender.com";

interface Category {
  id: number;
  name: string;
  createdAt: string;
}

const CategoryManagement: React.FC = () => {
  const [categoryName, setCategoryName] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Get JWT token
  const getToken = () => {
    return sessionStorage.getItem("token");
  };

  // Fetch all categories
  const fetchCategories = async () => {
    try {
      setFetching(true);
      setError("");

      const token = getToken();

      const response = await fetch(
        `${API_URL}/api/user/categories`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }

      const data: Category[] = await response.json();
      setCategories(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setFetching(false);
    }
  };

  // Add new category
  const handleAddCategory = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const name = categoryName.trim();

    if (!name) {
      setError("Please enter a category name");
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setError("");

      const token = getToken();

      if (!token) {
        throw new Error("Please login as admin first");
      }

      const response = await fetch(
        `${API_URL}/api/admin/categories`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: name,
          }),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ||
          data?.error ||
          "Failed to add category"
        );
      }

      setMessage("Category added successfully!");
      setCategoryName("");

      // Refresh category list
      await fetchCategories();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // Load categories when component opens
  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">

      <h2 className="text-2xl font-bold mb-6">
        Category Management
      </h2>

      {/* Add Category Form */}
      <div className="bg-white shadow rounded-lg p-6 mb-8">

        <h3 className="text-lg font-semibold mb-4">
          Add New Category
        </h3>

        <form onSubmit={handleAddCategory}>

          <label className="block text-sm font-medium mb-2">
            Category Name
          </label>

          <input
            type="text"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder="Enter category name"
            maxLength={100}
            autoComplete="off"
            className="w-full border border-gray-300 rounded-lg p-3 mb-4
                        bg-white text-gray-900 placeholder-gray-400
                        focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 hover:bg-green-700
                       text-white px-6 py-3 rounded-lg
                       disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Category"}
          </button>

        </form>

        {message && (
          <p className="text-green-600 mt-4">
            {message}
          </p>
        )}

        {error && (
          <p className="text-red-600 mt-4">
            {error}
          </p>
        )}

      </div>

      {/* Category List */}
      <div className="bg-white shadow rounded-lg p-6">

        <div className="flex justify-between items-center mb-4">

          <h3 className="text-lg font-semibold">
            Existing Categories
          </h3>

          <button
            onClick={fetchCategories}
            disabled={fetching}
            className="text-green-700 hover:underline"
          >
            {fetching ? "Loading..." : "Refresh"}
          </button>

        </div>

        {fetching ? (
          <p>Loading categories...</p>
        ) : categories.length === 0 ? (
          <p className="text-gray-500">
            No categories found.
          </p>
        ) : (

          <div className="space-y-3">

            {categories.map((category) => (
              <div
                key={category.id}
                className="border rounded-lg p-4
                           flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">
                    {category.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    Category ID: {category.id}
                  </p>
                </div>

                <span className="text-green-700 text-sm">
                  Active
                </span>
              </div>
            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default CategoryManagement;
