import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "motion/react";
import { Mail, Phone, Calendar, Send, ClipboardCheck, ArrowRight } from "lucide-react";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { useState } from "react";
import { Link } from "react-router-dom";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

function BookContent() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    const path = "bookings";
    try {
      await addDoc(collection(db, path), {
        ...data,
        status: "pending",
        createdAt: serverTimestamp(),
      });
      
      setSubmitted(true);
      reset();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card p-16 border-brand-yellow/30"
        >
          <div className="w-20 h-20 bg-brand-yellow rounded-full flex items-center justify-center mx-auto mb-8">
            <ClipboardCheck size={40} className="text-brand-black" />
          </div>
          <h2 className="text-4xl font-display font-black uppercase tracking-tighter mb-6">Booking Request Sent.</h2>
          <p className="text-xl text-white/60 mb-12 leading-relaxed">
            Your request has been received. To help us prepare for our consultation, please complete our comprehensive onboarding form.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/onboarding" className="btn-primary px-12 py-6 text-lg group">
              Complete Onboarding <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button 
              onClick={() => setSubmitted(false)}
              className="text-white/40 uppercase tracking-widest text-xs font-bold hover:text-white transition-colors"
            >
              Back to form
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-5xl md:text-7xl font-display font-extrabold mb-8 tracking-tighter">
            BOOK A <span className="text-brand-yellow">CONSULTATION</span>
          </h1>
          <p className="text-xl text-white/60 mb-12 leading-relaxed">
            Ready to take your brand to the next level? Fill out the form below or choose a time on our calendar to discuss your project with our experts.
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-yellow/10 flex items-center justify-center text-brand-yellow shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg">Email Us</h4>
                <p className="text-white/60">harrykrownmedia@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-yellow/10 flex items-center justify-center text-brand-yellow shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg">Call Us</h4>
                <p className="text-white/60">+234 7061948149</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-yellow/10 flex items-center justify-center text-brand-yellow shrink-0">
                <Calendar size={24} />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg">Office Hours</h4>
                <p className="text-white/60">Mon - Fri: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-8 md:p-12">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70 ml-1">Full Name</label>
                <input 
                  {...register("name")}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-brand-yellow transition-colors"
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70 ml-1">Email Address</label>
                <input 
                  {...register("email")}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-brand-yellow transition-colors"
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70 ml-1">Phone Number</label>
                <input 
                  {...register("phone")}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-brand-yellow transition-colors"
                  placeholder="+234..."
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70 ml-1">Service Required</label>
                <select 
                  {...register("service")}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-brand-yellow transition-colors appearance-none"
                >
                  <option value="" className="bg-brand-black">Select a service</option>
                  <option value="pr" className="bg-brand-black">Public Relations</option>
                  <option value="social" className="bg-brand-black">Social Media Management</option>
                  <option value="branding" className="bg-brand-black">Event Branding</option>
                  <option value="video" className="bg-brand-black">Video Production</option>
                  <option value="seo" className="bg-brand-black">SEO Consultation</option>
                  <option value="academy" className="bg-brand-black">Academy Training</option>
                </select>
                {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 ml-1">Tell us about your project</label>
              <textarea 
                {...register("message")}
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-brand-yellow transition-colors"
                placeholder="Briefly describe your goals..."
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              <span>{isSubmitting ? "Sending..." : "Send Request"}</span>
              {!isSubmitting && <Send size={18} />}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

export default function BookPage() {
  return (
    <ErrorBoundary>
      <BookContent />
    </ErrorBoundary>
  );
}
