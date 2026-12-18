export type Category = { slug: string; name: string; icon: string; blurb: string };
export type Product = { id: string; name: string; category: string; price: number; unit: string; seller: string };

export const categories: Category[] = [
  { slug: "fast-food", name: "Fast Food", icon: "🍔", blurb: "Hot meals from local kitchens" },
  { slug: "grocery", name: "Grocery & Vegetables", icon: "🥬", blurb: "Daily essentials and fresh produce" },
  { slug: "cakes", name: "Birthday Cakes", icon: "🎂", blurb: "Custom and ready cakes" },
  { slug: "home-field-services", name: "Home & Field Services", icon: "🛠️", blurb: "Plumber, electrician, JCB, tractor" },
  { slug: "rides", name: "Smart Seva Rides", icon: "🚖", blurb: "Local ride booking" },
  { slug: "events-catering", name: "Events & Catering", icon: "🎉", blurb: "Functions, tents, catering" },
  { slug: "govt-forms", name: "Government Online Forms", icon: "📝", blurb: "Certificates and applications" },
  { slug: "govt-jobs", name: "Government Jobs", icon: "💼", blurb: "Job alerts and applications" },
  { slug: "marketplace", name: "Customer Marketplace", icon: "🛒", blurb: "Buy and sell locally" },
];

// SAMPLE DATA for Phase 1 only. Phase 2/3 replaces this with Supabase `products` queries.
export const products: Product[] = [
  { id: "p1", name: "Veg Burger", category: "fast-food", price: 79, unit: "1 pc", seller: "Sample Shop" },
  { id: "p2", name: "Tomato", category: "grocery", price: 30, unit: "1 kg", seller: "Sample Shop" },
  { id: "p3", name: "Chocolate Cake", category: "cakes", price: 450, unit: "500 g", seller: "Sample Bakery" },
  { id: "p4", name: "Basmati Rice", category: "grocery", price: 110, unit: "1 kg", seller: "Sample Shop" },
  { id: "p5", name: "Paneer Roll", category: "fast-food", price: 99, unit: "1 pc", seller: "Sample Shop" },
  { id: "p6", name: "Income Certificate Help", category: "govt-forms", price: 150, unit: "per form", seller: "Sample CSC" },
];
