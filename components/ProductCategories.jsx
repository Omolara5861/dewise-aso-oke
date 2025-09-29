"use client";

export default function ProductCategories() {
  const categories = [
    {
      id: 1,
      title: "Ready-To-Wear",
      products: [
        { id: 1, title: "Golden Aso Oke", imageSrc: "/assets/golden1.png" },
        { id: 2, title: "Golden Aso Oke", imageSrc: "/assets/golden2.png" },
        { id: 3, title: "Golden Aso Oke", imageSrc: "/assets/golden3.png" },
        { id: 4, title: "Golden Aso Oke", imageSrc: "/assets/golden4.png" },
      ],
    },
    {
      id: 2,
      title: "Occassion-based Styles",
      products: [
        { id: 1, title: "Golden Aso Oke", imageSrc: "/assets/golden1.png" },
        { id: 2, title: "Golden Aso Oke", imageSrc: "/assets/golden2.png" },
        { id: 3, title: "Golden Aso Oke", imageSrc: "/assets/golden3.png" },
        { id: 4, title: "Golden Aso Oke", imageSrc: "/assets/golden4.png" },
      ],
    },
    {
      id: 3,
      title: "Accessories",
      products: [
        { id: 1, title: "Golden Aso Oke", imageSrc: "/assets/golden1.png" },
        { id: 2, title: "Golden Aso Oke", imageSrc: "/assets/golden2.png" },
        { id: 3, title: "Golden Aso Oke", imageSrc: "/assets/golden3.png" },
        { id: 4, title: "Golden Aso Oke", imageSrc: "/assets/golden4.png" },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {categories.map((category) => (
        <div
          key={category.id}
          className="bg-[#FAFDFF] border border-[#E9E9E9] rounded-[5px] text-[#000921] p-4"
        >
          <h2 className="text-[20px] font-medium mb-4">{category.title}</h2>

          <div className="grid grid-cols-2 gap-4">
            {category.products.map((product) => (
              <div key={product.id}>
                <img
                  src={product.imageSrc}
                  alt={product.title}
                  className="w-full h-auto object-cover rounded"
                />
                <div className="mt-2 text-[12px] font-normal tracking-[0.4px]">
                  {product.title}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button className="w-[118px] h-[29px] py-[9.5px] text-[15.2px] font-medium tracking-[0.14px] text-[#000921] hover:underline">
              Discover more
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
