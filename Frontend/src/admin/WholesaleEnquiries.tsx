
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  RefreshCw,
  MessageSquare,
  Phone,
  Mail,
  Building2,
  Package,
  CalendarDays,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Clock,
} from "lucide-react";

interface WholesaleEnquiry {
  id: number;
  businessName: string;
  phone: string;
  email: string;
  quantity: number;
  status: "NEW" | "CONTACTED" | "CLOSED";
  createdAt: string;
}

const API_BASE_URL = "https://farm2feast.onrender.com";

export default function WholesaleEnquiries() {
  const [enquiries, setEnquiries] = useState<WholesaleEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [filter, setFilter] = useState("ALL");

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const token = sessionStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in as an administrator.");
      }

      const response = await fetch(
        `${API_BASE_URL}/api/wholesale/admin/enquiries`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error("You are not authorized to view these enquiries.");
        }

        throw new Error("Unable to load wholesale enquiries.");
      }

      const data: WholesaleEnquiry[] = await response.json();
      setEnquiries(data);
    } catch (err) {
      console.error("Error fetching enquiries:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading enquiries."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchEnquiries();
  }, [fetchEnquiries]);

  const updateStatus = async (
    id: number,
    newStatus: WholesaleEnquiry["status"]
  ) => {
    try {
      setUpdatingId(id);

      const token = sessionStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in again.");
      }

      const response = await fetch(
        `${API_BASE_URL}/api/wholesale/admin/enquiries/${id}/status?status=${newStatus}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Unable to update enquiry status.");
      }

      const updatedEnquiry: WholesaleEnquiry = await response.json();

      setEnquiries((previous) =>
        previous.map((enquiry) =>
          enquiry.id === id ? updatedEnquiry : enquiry
        )
      );
    } catch (err) {
      console.error("Error updating enquiry:", err);
      alert(
        err instanceof Error
          ? err.message
          : "Unable to update status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredEnquiries =
    filter === "ALL"
      ? enquiries
      : enquiries.filter((enquiry) => enquiry.status === filter);

  const newCount = enquiries.filter(
    (enquiry) => enquiry.status === "NEW"
  ).length;

  const contactedCount = enquiries.filter(
    (enquiry) => enquiry.status === "CONTACTED"
  ).length;

  const closedCount = enquiries.filter(
    (enquiry) => enquiry.status === "CLOSED"
  ).length;

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const statusStyle = (status: WholesaleEnquiry["status"]) => {
    switch (status) {
      case "NEW":
        return "bg-blue-100 text-blue-700";
      case "CONTACTED":
        return "bg-yellow-100 text-yellow-800";
      case "CLOSED":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-4 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
                to="/admin/dashboard"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5e9df] text-gray-600 transition hover:bg-[#f4f7ef]"
                aria-label="Back to admin dashboard"
              >
                <ArrowLeft size={19} />
            </Link>

            <h1 className="text-2xl font-black text-gray-900 sm:text-3xl">
              Wholesale Enquiries
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              View and manage customer and wholesale enquiries.
            </p>
          </div>

          <button
            onClick={() => void fetchEnquiries()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-8">
        {/* Summary Cards */}
        <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Total Enquiries"
            value={enquiries.length}
            icon={<MessageSquare size={21} />}
            color="bg-green-100 text-green-800"
          />

          <SummaryCard
            title="New"
            value={newCount}
            icon={<Clock size={21} />}
            color="bg-blue-100 text-blue-700"
          />

          <SummaryCard
            title="Contacted"
            value={contactedCount}
            icon={<Phone size={21} />}
            color="bg-yellow-100 text-yellow-800"
          />

          <SummaryCard
            title="Closed"
            value={closedCount}
            icon={<CheckCircle2 size={21} />}
            color="bg-emerald-100 text-emerald-800"
          />
        </div>

        {/* Filters */}
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {["ALL", "NEW", "CONTACTED", "CLOSED"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === status
                  ? "bg-green-800 text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-green-50"
              }`}
            >
              {status === "ALL" ? "All Enquiries" : status}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertCircle size={20} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">Unable to load enquiries</p>
              <p className="mt-1 text-sm">{error}</p>
              <button
                onClick={() => void fetchEnquiries()}
                className="mt-2 text-sm font-bold underline"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white">
            <Loader2 size={34} className="animate-spin text-green-800" />
            <p className="mt-3 text-sm text-gray-500">
              Loading enquiries...
            </p>
          </div>
        ) : !error && filteredEnquiries.length === 0 ? (
          /* Empty State */
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-800">
              <MessageSquare size={28} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              No enquiries found
            </h3>

            <p className="mt-1 max-w-sm text-sm text-gray-500">
              {filter === "ALL"
                ? "Customer and wholesale enquiries will appear here when submitted."
                : `There are no enquiries with ${filter} status.`}
            </p>
          </div>
        ) : (
          /* Enquiry List */
          <div className="space-y-4">
            {filteredEnquiries.map((enquiry) => (
              <div
                key={enquiry.id}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
              >
                <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                  {/* Customer Details */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-800">
                        <Building2 size={21} />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {enquiry.businessName}
                        </h3>
                        <p className="text-xs text-gray-400">
                          Enquiry #{enquiry.id}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyle(
                          enquiry.status
                        )}`}
                      >
                        {enquiry.status}
                      </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <DetailItem
                        icon={<Phone size={17} />}
                        label="Phone"
                        value={enquiry.phone}
                      />

                      <DetailItem
                        icon={<Mail size={17} />}
                        label="Email"
                        value={enquiry.email}
                      />

                      <DetailItem
                        icon={<Package size={17} />}
                        label="Required Quantity"
                        value={`${enquiry.quantity} kg`}
                      />

                      <DetailItem
                        icon={<CalendarDays size={17} />}
                        label="Submitted On"
                        value={formatDate(enquiry.createdAt)}
                      />
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={`tel:${enquiry.phone}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-green-200 px-4 py-2 text-sm font-semibold text-green-800 hover:bg-green-50"
                      >
                        <Phone size={15} />
                        Call Customer
                      </a>

                      <a
                        href={`mailto:${enquiry.email}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                      >
                        <Mail size={15} />
                        Send Email
                      </a>
                    </div>
                  </div>

                  {/* Status Management */}
                  <div className="w-full border-t border-gray-100 pt-4 xl:w-56 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-0">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Update Status
                    </label>

                    <select
                      value={enquiry.status}
                      disabled={updatingId === enquiry.id}
                      onChange={(event) =>
                        void updateStatus(
                          enquiry.id,
                          event.target.value as WholesaleEnquiry["status"]
                        )
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-semibold text-gray-700 outline-none focus:border-green-700 disabled:opacity-50"
                    >
                      <option value="NEW">New</option>
                      <option value="CONTACTED">Contacted</option>
                      <option value="CLOSED">Closed</option>
                    </select>

                    {updatingId === enquiry.id && (
                      <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                        <Loader2 size={14} className="animate-spin" />
                        Updating status...
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

/* Summary Card */
interface SummaryCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

function SummaryCard({
  title,
  value,
  icon,
  color,
}: SummaryCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-2 text-3xl font-black text-gray-900">
            {value.toLocaleString("en-IN")}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

/* Detail Item */
interface DetailItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function DetailItem({ icon, label, value }: DetailItemProps) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="mt-0.5 text-gray-400">{icon}</div>

      <div className="min-w-0">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="break-words text-sm font-semibold text-gray-800">
          {value}
        </p>
      </div>
    </div>
  );
}
