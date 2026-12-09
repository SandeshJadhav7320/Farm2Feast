
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  RefreshCw,
  Tags,
  FolderTree,
} from "lucide-react";

const API_URL = "https://farm2feast.onrender.com";

interface Category {
  id: number;
  name: string;
  createdAt: string;
}

interface SubCategory {
  id: number;
  name: string;
  categoryId: number;
  categoryName: string;
  createdAt: string;
}

const CategoryManagement: React.FC = () => {
  // Main category states
  const [categoryName, setCategoryName] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  // Subcategory states
  const [subCategoryName, setSubCategoryName] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [subLoading, setSubLoading] = useState(false);
  const [fetchingSubCategories, setFetchingSubCategories] = useState(false);

  // General states
  const [fetching, setFetching] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getToken = () => sessionStorage.getItem("token");

  // Common API response handling
  const getErrorMessage = async (
    response: Response,
    defaultMessage: string
  ) => {
    const data = await response.json().catch(() => null);

    if (response.status === 404) {
      return "API endpoint not found. Please check whether the subcategory API is deployed on Render.";
    }

    return data?.message || data?.error || defaultMessage;
  };

  // Fetch main categories
  const fetchCategories = useCallback(async () => {
    try {
      setFetching(true);
      setError("");

      const token = getToken();

      if (!token) {
        throw new Error("Please sign in again.");
      }

      const response = await fetch(`${API_URL}/api/user/categories`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(
          await getErrorMessage(response, "Failed to fetch categories.")
        );
      }

      const data: Category[] = await response.json();

      setCategories(data);

      // Automatically select the first category if none is selected
      if (data.length > 0) {
        setSelectedCategoryId((previous) => {
          if (previous && data.some((category) =>
            category.id.toString() === previous
          )) {
            return previous;
          }

          return data[0].id.toString();
        });
      } else {
        setSelectedCategoryId("");
        setSubCategories([]);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setFetching(false);
    }
  }, []);

  // Fetch subcategories for selected main category
  const fetchSubCategories = useCallback(async () => {
    if (!selectedCategoryId) {
      setSubCategories([]);
      return;
    }

    try {
      setFetchingSubCategories(true);
      setError("");

      const token = getToken();

      if (!token) {
        throw new Error("Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/user/categories/${selectedCategoryId}/subcategories`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          await getErrorMessage(
            response,
            "Failed to fetch subcategories."
          )
        );
      }

      const data: SubCategory[] = await response.json();
      setSubCategories(data);
    } catch (err) {
      setSubCategories([]);
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setFetchingSubCategories(false);
    }
  }, [selectedCategoryId]);

  // Load categories when component opens
  useEffect(() => {
    void fetchCategories();
  }, [fetchCategories]);

  // Load subcategories whenever selected category changes
  useEffect(() => {
    void fetchSubCategories();
  }, [fetchSubCategories]);

  // Add main category
  const handleAddCategory = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const name = categoryName.trim();

    if (!name) {
      setError("Please enter a category name.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setError("");

      const token = getToken();

      if (!token) {
        throw new Error("Please sign in as admin first.");
      }

      const response = await fetch(`${API_URL}/api/admin/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name }),
      });

      if (!response.ok) {
        throw new Error(
          await getErrorMessage(response, "Failed to add category.")
        );
      }

      const data: Category = await response.json();

      setMessage(`Main category "${data.name}" added successfully!`);
      setCategoryName("");

      // Refresh categories and select the newly created category
      const refreshResponse = await fetch(
        `${API_URL}/api/user/categories`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (refreshResponse.ok) {
        const updatedCategories: Category[] =
          await refreshResponse.json();

        setCategories(updatedCategories);
        setSelectedCategoryId(data.id.toString());
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // Add subcategory
  const handleAddSubCategory = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const name = subCategoryName.trim();

    if (!name) {
      setError("Please enter a subcategory name.");
      return;
    }

    if (!selectedCategoryId) {
      setError("Please select a main category first.");
      return;
    }

    try {
      setSubLoading(true);
      setMessage("");
      setError("");

      const token = getToken();

      if (!token) {
        throw new Error("Please sign in as admin first.");
      }

      const response = await fetch(
        `${API_URL}/api/admin/subcategories`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name,
            categoryId: Number(selectedCategoryId),
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          await getErrorMessage(
            response,
            "Failed to add subcategory."
          )
        );
      }

      const data: SubCategory = await response.json();

      setMessage(
        `Subcategory "${data.name}" added successfully!`
      );

      setSubCategoryName("");

      // Refresh subcategories
      await fetchSubCategories();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Back button */}
        <Link
          to="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-900"
        >
          <ArrowLeft size={18} />
          Back to Admin Dashboard
        </Link>

        {/* Page heading */}
        <div className="mb-8">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-800">
            <Tags size={25} />
          </div>

          <h1 className="text-3xl font-black text-stone-900">
            Category Management
          </h1>

          <p className="mt-2 text-stone-500">
            Create and manage main categories and their subcategories.
          </p>
        </div>

        {/* General messages */}
        {message && (
          <p className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {message}
          </p>
        )}

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {/* ADD MAIN CATEGORY */}
        <div className="mb-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-stone-900">
            <Plus size={20} className="text-green-700" />
            Add Main Category
          </h2>

          <form onSubmit={handleAddCategory}>
            <label
              htmlFor="category-name"
              className="mb-2 block text-sm font-semibold text-stone-700"
            >
              Main Category Name
            </label>

            <input
              id="category-name"
              type="text"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              placeholder="e.g. Vegetables, Fruits, Dairy"
              maxLength={100}
              autoComplete="off"
              className="mb-4 w-full rounded-xl border border-stone-300 bg-stone-50 p-3 text-sm text-stone-900 outline-none transition focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
            />

            <button
              type="submit"
              disabled={loading || !categoryName.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={17} />
              {loading ? "Adding..." : "Add Main Category"}
            </button>
          </form>
        </div>

        {/* EXISTING MAIN CATEGORIES */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-stone-100 p-5">
            <div>
              <h2 className="font-bold text-stone-900">
                Existing Main Categories
              </h2>

              <p className="mt-1 text-xs text-stone-500">
                {categories.length} categor{categories.length === 1 ? "y" : "ies"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void fetchCategories()}
              disabled={fetching}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-200 px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={fetching ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {fetching ? (
            <p className="p-8 text-center text-sm text-stone-500">
              Loading categories...
            </p>
          ) : categories.length === 0 ? (
            <p className="p-8 text-center text-sm text-stone-500">
              No categories found. Add your first category above.
            </p>
          ) : (
            <div className="divide-y divide-stone-100">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between gap-3 px-5 py-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-700">
                      <Tags size={18} />
                    </div>

                    <div>
                      <p className="font-semibold text-stone-900">
                        {category.name}
                      </p>

                      <p className="text-xs text-stone-500">
                        Category ID: {category.id}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    Active
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ADD SUBCATEGORY */}
        <div className="mb-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-stone-900">
            <FolderTree size={20} className="text-green-700" />
            Add Subcategory
          </h2>

          <form onSubmit={handleAddSubCategory}>
            <label
              htmlFor="parent-category"
              className="mb-2 block text-sm font-semibold text-stone-700"
            >
              Select Main Category
            </label>

            <select
              id="parent-category"
              value={selectedCategoryId}
              onChange={(e) => {
                setSelectedCategoryId(e.target.value);
                setMessage("");
                setError("");
              }}
              disabled={categories.length === 0}
              className="mb-4 w-full rounded-xl border border-stone-300 bg-stone-50 p-3 text-sm text-stone-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:opacity-50"
            >
              {categories.length === 0 ? (
                <option value="">Add a main category first</option>
              ) : (
                categories.map((category) => (
                  <option
                    key={category.id}
                    value={category.id.toString()}
                  >
                    {category.name} (ID: {category.id})
                  </option>
                ))
              )}
            </select>

            <label
              htmlFor="subcategory-name"
              className="mb-2 block text-sm font-semibold text-stone-700"
            >
              Subcategory Name
            </label>

            <input
              id="subcategory-name"
              type="text"
              value={subCategoryName}
              onChange={(e) => setSubCategoryName(e.target.value)}
              placeholder="e.g. Onion, Potato, Ginger"
              maxLength={100}
              autoComplete="off"
              className="mb-4 w-full rounded-xl border border-stone-300 bg-stone-50 p-3 text-sm text-stone-900 outline-none transition focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
            />

            <button
              type="submit"
              disabled={
                subLoading ||
                !subCategoryName.trim() ||
                !selectedCategoryId
              }
              className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={17} />
              {subLoading ? "Adding..." : "Add Subcategory"}
            </button>
          </form>
        </div>

        {/* EXISTING SUBCATEGORIES */}
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-stone-100 p-5">
            <div>
              <h2 className="font-bold text-stone-900">
                Existing Subcategories
              </h2>

              <p className="mt-1 text-xs text-stone-500">
                {categories.find(
                  (category) =>
                    category.id.toString() === selectedCategoryId
                )?.name || "Select a main category"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void fetchSubCategories()}
              disabled={fetchingSubCategories || !selectedCategoryId}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-200 px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={fetchingSubCategories ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {fetchingSubCategories ? (
            <p className="p-8 text-center text-sm text-stone-500">
              Loading subcategories...
            </p>
          ) : subCategories.length === 0 ? (
            <p className="p-8 text-center text-sm text-stone-500">
              No subcategories found for this main category.
            </p>
          ) : (
            <div className="divide-y divide-stone-100">
              {subCategories.map((subCategory) => (
                <div
                  key={subCategory.id}
                  className="flex items-center justify-between gap-3 px-5 py-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
                      <FolderTree size={18} />
                    </div>

                    <div>
                      <p className="font-semibold text-stone-900">
                        {subCategory.name}
                      </p>

                      <p className="text-xs text-stone-500">
                        Subcategory ID: {subCategory.id}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                    Subcategory
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default CategoryManagement;
