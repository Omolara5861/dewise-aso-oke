"use client";

export default function ProductGroup() {
  const products = [
    {
      id: 1,
      title: "Luxury Couple Aso-Oke",
      imageSrc: "/assets/luxury1.png",
    },
    {
      id: 2,
      title: "Luxury Couple Aso-Oke",
      imageSrc: "/assets/luxury2.png",
    },
    {
      id: 3,
      title: "Luxury Couple Aso-Oke",
      imageSrc: "/assets/luxury3.png",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-[#FAFDFF] border border-[#E9E9E9] rounded-[5px] overflow-hidden"
        >
          <div className="px-4 pt-4 text-[15.2px] font-medium text-[#000921]">
            {product.title}
          </div>

          <div className="mt-2">
            <img
              src={product.imageSrc}
              alt={product.title}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="px-4 pb-4 pt-2">
            <button className="w-[94px] h-[29.45px] py-[9.5px] text-[16px] font-medium text-[#000921] bg-transparent hover:underline">
              Shop Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
