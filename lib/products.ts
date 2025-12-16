export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  categorySlug: string
  images: string[]
  inStock: boolean
  rating: number
  reviewCount: number
  features: string[]
}

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Leather Journal",
    description:
      "Luxurious full-grain leather journal with 200 cream-colored pages. Perfect for journaling, note-taking, or sketching. Features an elastic closure and ribbon bookmark.",
    price: 29.99,
    category: "Notebooks",
    categorySlug: "notebooks",
    images: ["/premium-leather-notebook-journal-on-white-backgrou.jpg", "/placeholder.svg?height=400&width=400"],
    inStock: true,
    rating: 4.8,
    reviewCount: 124,
    features: [
      "Full-grain leather cover",
      "200 acid-free pages",
      "Elastic closure band",
      "Ribbon bookmark",
      "Lay-flat binding",
    ],
  },
  {
    id: "2",
    name: "Executive Fountain Pen Set",
    description:
      "Elegant fountain pen set with premium metal construction and smooth ink flow. Comes with a luxury presentation case and 6 ink cartridges.",
    price: 49.99,
    category: "Pens & Pencils",
    categorySlug: "pens-pencils",
    images: ["/elegant-fountain-pen-set-with-case-on-white-backgr.jpg", "/placeholder.svg?height=400&width=400"],
    inStock: true,
    rating: 4.9,
    reviewCount: 89,
    features: [
      "Premium metal construction",
      "Smooth-flowing nib",
      "Luxury presentation case",
      "6 ink cartridges included",
      "Refillable design",
    ],
  },
  {
    id: "3",
    name: "Minimalist Desk Organizer",
    description:
      "Modern desk organizer with multiple compartments for pens, paper clips, and other office essentials. Made from sustainable bamboo wood.",
    price: 34.99,
    category: "Desk Accessories",
    categorySlug: "desk-accessories",
    images: ["/modern-minimal-desk-organizer-with-stationery-on-w.jpg", "/placeholder.svg?height=400&width=400"],
    inStock: true,
    rating: 4.7,
    reviewCount: 156,
    features: [
      "Sustainable bamboo construction",
      "Multiple compartments",
      "Non-slip base",
      "Modern minimalist design",
      "Easy to clean",
    ],
  },
  {
    id: "4",
    name: "Colorful Sticky Notes Pack",
    description:
      "Vibrant collection of sticky notes in 6 different colors. Perfect for organizing tasks, marking pages, and leaving reminders. Each pad contains 100 sheets.",
    price: 12.99,
    category: "Paper Products",
    categorySlug: "paper-products",
    images: ["/colorful-sticky-notes-set-arranged-on-white-backgr.jpg", "/placeholder.svg?height=400&width=400"],
    inStock: true,
    rating: 4.6,
    reviewCount: 203,
    features: ["6 vibrant colors", "100 sheets per pad", "Strong adhesive", "Repositionable", "3x3 inch size"],
  },
  {
    id: "5",
    name: "Professional Notebook Set",
    description:
      "Set of 3 hardcover notebooks with dotted pages. Ideal for bullet journaling, planning, and creative work. Each notebook has 120 pages.",
    price: 24.99,
    category: "Notebooks",
    categorySlug: "notebooks",
    images: ["/stack-of-various-notebooks-and-journals.jpg", "/placeholder.svg?height=400&width=400"],
    inStock: true,
    rating: 4.7,
    reviewCount: 178,
    features: [
      "Set of 3 notebooks",
      "Dotted grid pages",
      "Hardcover protection",
      "120 pages each",
      "Premium paper quality",
    ],
  },
  {
    id: "6",
    name: "Gel Pen Collection",
    description:
      "Smooth-writing gel pens in 12 vibrant colors. Perfect for note-taking, drawing, and creative projects. Features quick-drying ink that won't smudge.",
    price: 16.99,
    category: "Pens & Pencils",
    categorySlug: "pens-pencils",
    images: ["/collection-of-pens-and-pencils-arranged-neatly.jpg", "/placeholder.svg?height=400&width=400"],
    inStock: true,
    rating: 4.8,
    reviewCount: 267,
    features: ["12 vibrant colors", "Smooth gel ink", "Quick-drying formula", "0.7mm tip", "Comfortable grip"],
  },
  {
    id: "7",
    name: "Wooden Desktop Set",
    description:
      "Complete desktop organization set featuring pen holder, letter tray, and memo pad holder. Crafted from premium oak wood with a natural finish.",
    price: 54.99,
    category: "Desk Accessories",
    categorySlug: "desk-accessories",
    images: ["/modern-desk-accessories-and-organizers.jpg", "/placeholder.svg?height=400&width=400"],
    inStock: true,
    rating: 4.9,
    reviewCount: 92,
    features: ["Premium oak wood", "3-piece set", "Natural wood finish", "Sturdy construction", "Elegant design"],
  },
  {
    id: "8",
    name: "Weekly Planner Pad",
    description:
      "Undated weekly planner with 52 tear-off sheets. Features hourly scheduling, to-do lists, and notes sections. Perfect for organizing your week.",
    price: 18.99,
    category: "Paper Products",
    categorySlug: "paper-products",
    images: ["/various-paper-products-sticky-notes-planners.jpg", "/placeholder.svg?height=400&width=400"],
    inStock: true,
    rating: 4.7,
    reviewCount: 145,
    features: ["52 weekly sheets", "Undated format", "Hourly schedule", "To-do list section", "High-quality paper"],
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug)
}

export const categories = [
  {
    name: "Notebooks",
    slug: "notebooks",
    description: "Premium notebooks and journals for all your writing needs",
    image: "/stack-of-various-notebooks-and-journals.jpg",
  },
  {
    name: "Pens & Pencils",
    slug: "pens-pencils",
    description: "Quality writing instruments for every occasion",
    image: "/collection-of-pens-and-pencils-arranged-neatly.jpg",
  },
  {
    name: "Desk Accessories",
    slug: "desk-accessories",
    description: "Organize your workspace with style and functionality",
    image: "/modern-desk-accessories-and-organizers.jpg",
  },
  {
    name: "Paper Products",
    slug: "paper-products",
    description: "Essential paper products for planning and organization",
    image: "/various-paper-products-sticky-notes-planners.jpg",
  },
]
