
import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  ArrowLeft,
  Crown,
  ImagePlus,
  Upload,
  X,
  CheckCircle2,
  Loader2,
  Package,
  IndianRupee,
  Star,
  Tag,
  FileText,
} from "lucide-react";

interface PremiumProductResponse {
  id: number;
  name: string;
  price: number;
  description: string;
  rating: number;
  category: string;
  imageUrl: string;
  createdAt: string;
}

export default function AddPremiumMakhana() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState("5");
  const [category, setCategory] = useState("Premium Makhana");

  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setErrorMessage("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setErrorMessage("Please select a JPG, PNG, or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("Image size must not exceed 5MB.");
      event.target.value = "";
      return;
    }

    setImage(file);

    const previewUrl = URL.createObjectURL(file);
    setImagePreview((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return previewUrl;
    });
  };

  const removeImage = () => {
    setImage(null);

    setImagePreview((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return "";
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const resetForm = () => {
    setName("");
    setPrice("");
    setDescription("");
    setRating("5");
    setCategory("Premium Makhana");
    setImage(null);

    setImagePreview((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return "";
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    if (!image) {
      setErrorMessage("Please select a product image.");
      return;
    }

    if (!name.trim() || !description.trim() || !category.trim()) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    const numericPrice = Number(price);
    const numericRating = Number(rating);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setErrorMessage("Please enter a valid price greater than zero.");
      return;
    }

    if (
      !Number.isFinite(numericRating) ||
      numericRating < 0 ||
      numericRating > 5
    ) {
      setErrorMessage("Rating must be between 0 and 5.");
      return;
    }

    const token = sessionStorage.getItem("token");

    if (!token) {
      setErrorMessage("Your session has expired. Please sign in again.");
      return;
    }

    const formData = new FormData();

    formData.append("name", name.trim());
    formData.append("price", numericPrice.toString());
    formData.append("description", description.trim());
    formData.append("rating", numericRating.toString());
    formData.append("category", category.trim());
    formData.append("image", image);

    try {
      setLoading(true);

      const response = await fetch(
        "https://farm2feast.onrender.com/api/admin/premium-products",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          errorText || `Failed to add product (${response.status})`
        );
      }

      const data: PremiumProductResponse = await response.json();

      setSuccessMessage(
        `${data.name} has been added successfully!`
      );

      resetForm();
    } catch (error) {
      console.error("Error adding premium product:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8f4]">
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">

        {/* Page Header */}
        <div className="mb-8">
          <Link
              to="/admin/dashboard"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5e9df] text-gray-600 transition hover:bg-[#f4f7ef]"
              aria-label="Back to admin dashboard"
            >
              <ArrowLeft size={19} />
          </Link>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-700">
                <Crown size={17} />
                Premium Collection
              </div>

              <h1 className="text-3xl font-black text-gray-900 sm:text-4xl">
                Add Premium Makhana
              </h1>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Add a new premium product to your homepage collection.
              </p>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <Package size={28} />
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 lg:grid-cols-3">

            {/* Left: Product Information */}
            <div className="space-y-6 lg:col-span-2">

              <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900">
                    Product Information
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Enter the basic details of your premium product.
                  </p>
                </div>

                {/* Product Name */}
                <div className="mb-5">
                  <label
                    htmlFor="productName"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Product Name *
                  </label>

                  <div className="relative">
                    <Package
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="productName"
                      type="text"
                      required
                      maxLength={150}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="e.g. Premium Himalayan Peri Peri Makhana"
                      className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-green-700 focus:bg-white focus:text-gray-900 focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                </div>

                {/* Price and Rating */}
                <div className="mb-5 grid gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="price"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Product Price (₹) *
                    </label>

                    <div className="relative">
                      <IndianRupee
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        id="price"
                        type="number"
                        min="0.01"
                        step="0.01"
                        required
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
                        placeholder="299"
                        className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-green-700 focus:bg-white focus:text-gray-900 focus:ring-2 focus:ring-green-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rating"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Product Rating *
                    </label>

                    <div className="relative">
                      <Star
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500"
                      />

                      <input
                        id="rating"
                        type="number"
                        min="0"
                        max="5"
                        step="0.1"
                        required
                        value={rating}
                        onChange={(event) => setRating(event.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-green-700 focus:bg-white focus:text-gray-900 focus:ring-2 focus:ring-green-100"
                      />
                    </div>

                    <p className="mt-1 text-xs text-gray-400">
                      Enter a rating between 0 and 5.
                    </p>
                  </div>
                </div>

                {/* Category */}
                <div className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm font-medium text-gray-900 outline-none transition focus:border-green-700 focus:bg-white focus:ring-2 focus:ring-green-100">
                  <label
                    htmlFor="category"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Product Category *
                  </label>

                  <div className="relative">
                    <Tag
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <select
                      id="category"
                      required
                      value={category}
                      onChange={(event) => setCategory(event.target.value)}
                      className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                    >
                      <option className="bg-white text-gray-900" value="Premium Makhana">
                        Premium Makhana
                      </option>
                      <option className="bg-white text-gray-900" value="Flavoured Makhana">
                        Flavoured Makhana
                      </option>
                      <option className="bg-white text-gray-900" value="Organic Makhana">
                        Organic Makhana
                      </option>
                      <option className="bg-white text-gray-900" value="Premium Combo">
                        Premium Combo
                      </option>
                      <option className="bg-white text-gray-900" value="Gift Pack">
                        Gift Pack
                      </option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="description"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Product Description *
                  </label>

                  <div className="relative">
                    <FileText
                      size={18}
                      className="absolute left-3 top-4 text-gray-400"
                    />

                    <textarea
                      id="description"
                      required
                      rows={5}
                      maxLength={2000}
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                      placeholder="Describe the taste, quality, ingredients and special features of your premium makhana..."
                      className="w-full resize-y rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm font-medium text-gray-900 placeholder:text-gray-400 caret-green-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-2 focus:ring-green-100"
                    />
                  </div>

                  <p className="mt-1 text-right text-xs text-gray-400">
                    {description.length}/2000 characters
                  </p>
                </div>
              </section>
            </div>

            {/* Right: Image Upload */}
            <div className="space-y-6">

              <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="text-lg font-bold text-gray-900">
                  Product Image
                </h2>

                <p className="mb-5 mt-1 text-sm text-gray-500">
                  Upload a clear image of your product.
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />

                {imagePreview ? (
                  <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                    <img
                      src={imagePreview}
                      alt="Premium product preview"
                      className="h-64 w-full object-contain"
                    />

                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-red-600 shadow-md transition hover:bg-red-50"
                      aria-label="Remove selected image"
                    >
                      <X size={18} />
                    </button>

                    <div className="border-t border-gray-200 bg-white p-3">
                      <p className="truncate text-sm font-semibold text-gray-700">
                        {image?.name}
                      </p>

                      <p className="text-xs text-gray-400">
                        {image
                          ? `${(image.size / 1024 / 1024).toFixed(2)} MB`
                          : ""}
                      </p>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex min-h-64 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 text-center transition hover:border-green-600 hover:bg-green-50"
                  >
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800">
                      <ImagePlus size={28} />
                    </div>

                    <p className="text-sm font-bold text-gray-800">
                      Click to upload image
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      JPG, PNG or WEBP
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Maximum file size: 5MB
                    </p>
                  </button>
                )}

                {imagePreview && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                  >
                    <Upload size={16} />
                    Change Image
                  </button>
                )}
              </section>

              {/* Information Card */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <div className="mb-2 flex items-center gap-2 text-amber-800">
                  <Crown size={18} />
                  <h3 className="font-bold">Premium Collection</h3>
                </div>

                <p className="text-sm leading-6 text-amber-900/80">
                  Products added here will be stored separately from regular
                  shop products and can be displayed in your homepage premium
                  collection.
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          {errorMessage && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <X size={19} className="mt-0.5 shrink-0" />
              <p>{errorMessage}</p>
            </div>
          )}

          {successMessage && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
              <p>{successMessage}</p>
            </div>
          )}

          {/* Submit Buttons */}
          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate("/admin")}
              disabled={loading}
              className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-green-800 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-green-900/10 transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Uploading Product...
                </>
              ) : (
                <>
                  <Upload size={18} />
                  Add Premium Product
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
 