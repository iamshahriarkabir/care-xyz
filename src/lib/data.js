// এই ফাইলটি আমাদের "Services" এর ডাটাবেজ হিসেবে কাজ করবে (আপাতত)
import { Baby, HeartHandshake, Stethoscope } from "lucide-react";

export const services = [
  {
    id: "child-care",
    title: "Child Care & Babysitting",
    shortDescription: "Experienced babysitters to take care of your little ones.",
    description: "Our certified babysitters provide safe, engaging, and loving care for your children. Whether you need a few hours of help or full-day supervision, we ensure your child is in safe hands. We focus on educational activities, safe play, and routine management.",
    price: 500, // টাকা প্রতি ঘণ্টা বা দিন
    unit: "Day",
    image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?q=80&w=2070&auto=format&fit=crop",
    features: [
      "Certified and Background Checked Sitters",
      "Educational Games & Activities",
      "Meal Preparation & Feeding",
      "Bedtime Routine Management",
      "Emergency First Aid Trained"
    ]
  },
  {
    id: "elderly-care",
    title: "Elderly Care Service",
    shortDescription: "Professional caregivers for your parents.",
    description: "Compassionate care for your elderly family members. Our caregivers assist with daily living activities, medication management, companionship, and mobility support, ensuring dignity and comfort at home.",
    price: 800,
    unit: "Day",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=2068&auto=format&fit=crop",
    features: [
      "Assistance with Hygiene & Grooming",
      "Medication Reminders",
      "Mobility Support",
      "Light Housekeeping",
      "Companionship & Emotional Support"
    ]
  },
  {
    id: "special-care",
    title: "Special Needs Support",
    shortDescription: "Specialized care for sick or differently-abled members.",
    description: "Expert care for individuals requiring special attention due to illness or disability. Our staff is trained to handle sensitive situations with patience, empathy, and professional nursing skills where required.",
    price: 1000,
    unit: "Day",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
    features: [
      "24/7 Monitoring Support",
      "Post-Surgery Care",
      "Physiotherapy Assistance",
      "Vital Signs Monitoring",
      "Coordinate with Doctors"
    ]
  }
];

// আইডি দিয়ে সার্ভিস খোঁজার ফাংশন
export const getServiceById = (id) => {
  return services.find((service) => service.id === id);
};