import toast from "react-hot-toast";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { sendContactForm } from "@/services/api/contactApi";

// src/components/sections/Contact.jsx

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(10px)",
  },

  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",

    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-medium text-white/80">
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full rounded-2xl border border-white/10
          bg-white/[0.03]
          px-4 py-3
          text-sm text-white
          placeholder:text-white/30
          outline-none
          transition-all duration-300
          hover:border-white/20
          focus:border-violet-500/50
          focus:bg-white/[0.05]
          focus:ring-4 focus:ring-violet-500/10
        "
      />
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState(false);

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // VALIDATION
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      const data = await sendContactForm(formData);

      console.log(data);

      if (!data.success) {
        throw new Error(data.message || "Something went wrong");
      }

      setSuccess(true);

      toast.success("Message sent successfully");

      console.log(data);

      setSuccess(true);

      toast.success("Message sent successfully");

      // RESET FORM
      setFormData({
        name: "",
        email: "",
        company: "",
        message: "",
      });
    } catch (err) {
      console.error(err);

      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="
        relative overflow-hidden
        px-6 py-24
        sm:px-8 lg:px-12
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div
          className="
            absolute left-1/2 top-0
            h-[500px] w-[500px]
            -translate-x-1/2
            rounded-full
            bg-violet-600/10
            blur-3xl
          "
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="
          mx-auto grid max-w-7xl
          gap-16
          lg:grid-cols-2
          lg:items-center
        "
      >
        {/* Left Content */}
        <motion.div variants={itemVariants}>
          <div
            className="
              mb-6 inline-flex items-center
              rounded-full border border-violet-500/20
              bg-violet-500/10
              px-4 py-1 text-sm
              text-violet-300
              backdrop-blur-xl
            "
          >
            Contact
          </div>

          <h2
            className="
              max-w-xl
              text-4xl font-semibold
              leading-tight tracking-tight
              text-white
              sm:text-5xl
            "
          >
            Ready to put AI to work in your business?
          </h2>

          <p
            className="
              mt-6 max-w-lg
              text-base leading-8
              text-white/60
            "
          >
            Build intelligent systems, automate operations, and create scalable
            AI infrastructure designed for modern businesses.
          </p>

          <div className="mt-10 space-y-6">
            {[
              "AI workflow automation",
              "Custom AI agents",
              "Lead generation systems",
              "Enterprise-grade integrations",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div
                  className="
                    h-2 w-2 rounded-full
                    bg-violet-400
                  "
                />

                <span className="text-white/70">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Form Card */}
        <motion.div
          variants={itemVariants}
          className="
            relative overflow-hidden
            rounded-[32px]
            border border-white/10
            bg-white/[0.03]
            p-8
            shadow-2xl shadow-black/30
            backdrop-blur-2xl
          "
        >
          <div
            className="
              absolute inset-0
              bg-gradient-to-br
              from-violet-500/10
              via-transparent
              to-cyan-500/10
            "
          />

          <form onSubmit={handleSubmit} className="relative space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <InputField
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Carter"
              />

              <InputField
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
              />
            </div>

            <InputField
              label="Company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your company"
            />

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-white/80"
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                className="
                  w-full rounded-2xl border border-white/10
                  bg-white/[0.03]
                  px-4 py-4
                  text-sm text-white
                  placeholder:text-white/30
                  outline-none
                  transition-all duration-300
                  hover:border-white/20
                  focus:border-violet-500/50
                  focus:bg-white/[0.05]
                  focus:ring-4 focus:ring-violet-500/10
                "
              />
            </div>

            {/* Success Message */}
            {success && (
              <div
                className="
                  flex items-center gap-3
                  rounded-2xl border border-emerald-500/20
                  bg-emerald-500/10
                  px-4 py-3
                  text-sm text-emerald-300
                "
              >
                <CheckCircle2 size={18} />

                <span>
                  Your message has been sent successfully. We'll get back to you
                  shortly.
                </span>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div
                className="
                  rounded-2xl border border-red-500/20
                  bg-red-500/10
                  px-4 py-3
                  text-sm text-red-300
                "
              >
                {error}
              </div>
            )}

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              type="submit"
              className="
                group relative overflow-hidden
                flex w-full items-center justify-center gap-2
                rounded-2xl
                bg-gradient-to-r
                from-violet-500
                to-indigo-500
                px-6 py-4
                text-sm font-medium text-white
                shadow-lg shadow-violet-500/20
                transition-all duration-300
                hover:shadow-violet-500/40
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {/* Hover Glow */}
              <div
                className="
                  absolute inset-0
                  bg-white/10
                  opacity-0
                  transition-opacity duration-300
                  group-hover:opacity-100
                "
              />

              <span className="relative z-10 flex items-center gap-2">
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </span>
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
}


