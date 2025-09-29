// components/HotDeals.jsx
import ProductCard from "./ProductCard";

const hotDeals = [
  {
    id: 1,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img1.png",
  },
  {
    id: 2,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img2.png",
  },
  {
    id: 3,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img3.png",
  },
  {
    id: 4,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img1.png",
  },
  {
    id: 5,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img2.png",
  },
  {
    id: 6,
    name: "South African Bead",
    price: 216,
    image: "/assets/product_img3.png",
  },
  {
    id: 7,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img1.png",
  },
  {
    id: 8,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img2.png",
  },
  {
    id: 9,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img3.png",
  },
  {
    id: 10,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img1.png",
  },
  {
    id: 11,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img2.png",
  },
  {
    id: 12,
    name: "South African Bead",
    price: 326,
    image: "/assets/product_img3.png",
  }
];

export default function HotDeals() {
  return (
    <section className="bg-[#E9E9EF] py-8 mb-8">
      <div className="container mx-auto">
        <h3 className="text-[#1B1818] sm:text-lg md:text-xl font-semibold mb-8 text-center">
          HOT DEALS
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-4">
          {hotDeals.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
