
import { useState } from "react";
import {
  Building2,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
  Package,
  Truck,
  ShieldCheck,
  Sparkles,
  Leaf,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const benefits = [
  "Competitive wholesale pricing",
  "Bulk orders from 50kg+",
  "Custom packaging available",
  "Pan-India logistics support",
  "GST invoice provided",
  "Dedicated account support",
];

type FormData = {
  businessName: string;
  phone: string;
  quantity: string;
  email: string;
};

const initialFormData: FormData = {
  businessName: "",
  phone: "",
  quantity: "",
  email: "",
};

export default function B2B() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const API_BASE_URL = "https://farm2feast.onrender.com";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };


  

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (isSubmitting) return;

  setIsSubmitting(true);

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/wholesale/enquiries`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          businessName: formData.businessName.trim(),
          phone: formData.phone.trim(),
          quantity: Number(formData.quantity),
          email: formData.email.trim(),
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);

      console.error("Backend error:", errorData);

      throw new Error(
        errorData?.message ||
        `Unable to submit your enquiry. Server returned ${response.status}.`
      );
    }

    setSubmitted(true);
    setFormData(initialFormData);

  } catch (error) {
    console.error("Wholesale enquiry failed:", error);

    alert(
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again."
    );

  } finally {
    setIsSubmitting(false);
  }
};



  const inputClass =
    "w-full rounded-xl border border-[#dce5d3] bg-[#f8f9f4] px-4 py-3.5 text-sm text-[#294b32] outline-none transition-all placeholder:text-[#a1aa9b] focus:border-[#78966c] focus:bg-white focus:ring-4 focus:ring-[#78966c]/10";

  return (
    <section
      id="b2b"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#eaf1e3] via-[#f8f5e9] to-[#edf2e6] py-20 sm:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 45, 0],
                  y: [0, -35, 0],
                  scale: [1, 1.15, 1],
                }
          }
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-36 -top-32 h-[460px] w-[460px] rounded-full bg-[#b9d2a9]/40 blur-[120px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, -40, 0],
                  y: [0, 30, 0],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-36 h-[440px] w-[440px] rounded-full bg-[#ead6a5]/35 blur-[120px]"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[32px] border border-[#d6e1ce] bg-white/65 p-5 shadow-[0_25px_70px_rgba(43,75,48,0.10)] backdrop-blur-md sm:rounded-[38px] sm:p-8 lg:p-12"
        >
          {/* Decorative elements */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#b9cfae]/50" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#e3d2a9]/60" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Left: Wholesale information */}
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#cbdcbd] bg-[#edf4e8] px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#52734f]">
                <Building2 className="h-4 w-4 text-[#bd8b32]" />
                Wholesale & Business Partnerships
              </span>

              <h2 className="font-display text-3xl font-extrabold leading-tight text-[#24452e] sm:text-4xl lg:text-5xl">
                Grow Your Business
                <span className="mt-1 block bg-gradient-to-r from-[#527c4d] via-[#a47b32] to-[#527c4d] bg-clip-text text-transparent">
                  With Mithila Makhana.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-[#71806e] sm:text-base">
                Partner with Narayan Makhana for wholesale supply. We work
                with retailers, distributors, hospitality businesses and
                corporate buyers to bring quality makhana products to more
                customers.
              </p>

              {/* Benefits */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, x: -15 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: shouldReduceMotion ? 0 : index * 0.07,
                    }}
                    className="flex items-center gap-3 text-sm font-medium text-[#536b50]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#648d5a]" />
                    {benefit}
                  </motion.div>
                ))}
              </div>

              {/* Trust highlights */}
              <div className="mt-9 grid grid-cols-3 gap-3 border-t border-[#dce5d3] pt-7">
                <div className="flex flex-col items-center gap-2 rounded-2xl bg-[#edf4e8] px-2 py-4 text-center sm:flex-row sm:justify-center sm:text-left">
                  <Package className="h-6 w-6 shrink-0 text-[#a47b32]" />
                  <span className="text-xs font-semibold text-[#587052]">
                    Bulk Supply
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2 rounded-2xl bg-[#edf4e8] px-2 py-4 text-center sm:flex-row sm:justify-center sm:text-left">
                  <Truck className="h-6 w-6 shrink-0 text-[#527c4d]" />
                  <span className="text-xs font-semibold text-[#587052]">
                    Delivery Support
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2 rounded-2xl bg-[#edf4e8] px-2 py-4 text-center sm:flex-row sm:justify-center sm:text-left">
                  <ShieldCheck className="h-6 w-6 shrink-0 text-[#a47b32]" />
                  <span className="text-xs font-semibold text-[#587052]">
                    Quality Focused
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Enquiry form */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative rounded-[28px] border border-[#e0e7d9] bg-white p-6 shadow-[0_18px_50px_rgba(43,75,48,0.09)] sm:p-8"
            >
              <div className="mb-7">
                <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.17em] text-[#8b773f]">
                  <Sparkles className="h-4 w-4" />
                  Let's Work Together
                </span>

                <h3 className="font-display text-2xl font-extrabold text-[#294b32] sm:text-3xl">
                  Request a Wholesale Quote
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#849080]">
                  Tell us about your business and requirements. Our team can
                  get in touch with you.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-[#cbdcbd] bg-[#edf4e8] p-7 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#dcebd4] text-[#527c4d]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>

                  <h4 className="font-display text-xl font-bold text-[#294b32]">
                    Details Captured!
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#71806e]">
                    Thank you for contacting Narayan Makhana!
                    Your enquiry has been received successfully.
                    Our team will contact you soon.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData(initialFormData);
                    }}
                    className="mt-5 text-sm font-bold text-[#527c4d] underline underline-offset-4 hover:text-[#a47b32]"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="businessName"
                      className="mb-2 block text-sm font-semibold text-[#536b50]"
                    >
                      Business Or Store Name
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      autoComplete="organization"
                      value={formData.businessName}
                      onChange={handleChange}
                      required
                      placeholder="Your company or store name"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-semibold text-[#536b50]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quantity"
                        className="mb-2 block text-sm font-semibold text-[#536b50]"
                      >
                        Quantity (kg)
                      </label>
                      <input
                        id="quantity"
                        name="quantity"
                        type="number"
                        min="1"
                        step="1"
                        value={formData.quantity}
                        onChange={handleChange}
                        required
                        placeholder="e.g. 100"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-[#536b50]"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>

                  <motion.button
                    whileHover={shouldReduceMotion ? {} : { scale: 1.015 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#315d3c] to-[#527c4d] py-4 font-bold text-white shadow-lg shadow-[#315d3c]/15 transition-all duration-300 hover:shadow-xl hover:shadow-[#315d3c]/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Submitting..." : "Request Wholesale Quote"}
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </motion.button>

                  <p className="mt-3 text-sm leading-7 text-[#71806e]">
                    Thank you for contacting Narayan Makhana!
                    Your enquiry has been received successfully.
                    Our team will contact you soon.
                  </p>
                </form>
              )}

              {/* Contact details */}
              <div className="mt-7 flex flex-col gap-4 border-t border-[#e6ecdf] pt-6 sm:flex-row sm:flex-wrap sm:justify-between">
                <a
                  href="tel:+918405093617"
                  className="flex items-center gap-2 text-sm font-medium text-[#71806e] transition-colors hover:text-[#315d3c]"
                >
                  <Phone className="h-4 w-4 text-[#648d5a]" />
                  +91 8405093617
                </a>

                <a
                  href="mailto:info@narayanmakhana.com"
                  className="flex items-center gap-2 text-sm font-medium text-[#71806e] transition-colors hover:text-[#315d3c]"
                >
                  <Mail className="h-4 w-4 text-[#648d5a]" />
                  info@narayanmakhana.com
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Small footer note */}
        <p className="mt-7 flex items-center justify-center gap-2 text-center text-xs font-medium text-[#849080]">
          <Leaf className="h-4 w-4 text-[#78966c]" />
          Growing partnerships, rooted in Mithila.
        </p>
      </div>
    </section>
  );
}
