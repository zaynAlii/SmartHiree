// components/ContactForm.tsx
"use client"
// components/ContactForm.tsx
// components/ContactForm.tsx
import { useState, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation'; // Import useRouter
import { motion } from 'framer-motion'; // Import Framer Motion
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useAppDispatch } from '../../store/hooks';
import { int, setProfile } from '../../store/slices/slice';


interface ContactFormData {
  email: string;
  contact_number: int;
  description: string;
}

const ContactForm = ({uni_id}:{uni_id:int}) => {
  const router = useRouter(); // Initialize useRouter
  const [formData, setFormData] = useState<ContactFormData>({
    email: '',
    contact_number: 0,
    description: '',
  });
    const dispatch=useAppDispatch()
    const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true)
    
    dispatch(setProfile({profile:formData}))

    // Simulate API call (replace with your actual API call)
    // await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate 1-second delay
    
    // alert("Form Submitted (Check console for data)");
    // console.log("Form Data:", formData);
    setFormData({
        email: '',
        contact_number: 0,
        description: '',
    });
    // console.log("ta",isSubmitting)
    setIsSubmitting(false)
    // console.log("a",isSubmitting)
    router.push(`/profile/info/${uni_id}`); // Navigate to the success page
  };
//   console.log(isSubmitting)

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: {
            duration: 0.3,
        }
    }
  };

  return (
    <motion.div
      className={cn(
        "min-h-screen",
        "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500",
        "flex items-center justify-center",
        "py-12 px-4 sm:px-6 lg:px-8"
      )}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
        exit="exit"
    >
      <motion.div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-lg backdrop-blur-sm bg-opacity-80" variants={containerVariants}>
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Contact Us</h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <Label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                 className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <Label htmlFor="contact_number" className="block text-sm font-medium text-gray-700">Contact Number</Label>
              <Input
                id="contact_number"
                name="contact_number"
                type="tel"
                placeholder="Contact Number"
                value={formData.contact_number}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <Label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</Label>
              <Textarea
                id="description"
                name="description"
                rows={4}
                placeholder="Enter your message here..."
                value={formData.description}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <Button type="submit" className={cn("w-full", isSubmitting && "animate-pulse")}>
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default ContactForm;