import Image from "next/image";

const categories = [
  {
    id: 1,
    name: "BEST SELLER",
    active: true,
    image:
      "https://res.cloudinary.com/dwazgax0u/image/upload/v1787770402/image_317_t1bzlq.png",
  },
  {
    id: 2,
    name: "DRY FRUITS",
    active: false,
    image:
      "https://res.cloudinary.com/dwazgax0u/image/upload/v1787770419/image_290_3_bckmbj.png",
  },
  {
    id: 3,
    name: "EDIBLE SEEDS",
    active: false,
    image:
      "https://res.cloudinary.com/dwazgax0u/image/upload/v1787770367/image_320_luu8z2.png",
  },
  {
    id: 4,
    name: "HEALTHY SNACK",
    active: false,
    image:
      "https://res.cloudinary.com/dwazgax0u/image/upload/v1787770416/image_314_qpeckl.png",
  },
  {
    id: 5,
    name: "PACK & COMBO",
    active: false,
    image:
      "https://res.cloudinary.com/dwazgax0u/image/upload/v1787770426/image_294_ly9pgs.png",
  },
];

export default function CategorySection() {
  return (
    <section className="relative w-full z-10 pt-32 pb-8 mt-[-50px] md:mt-[-120px] xl:h-80 ">
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none flex flex-col ">
        <div className="w-full relative leading-none h-60 overflow-hidden">
          <img
            src="/footer/footerbg.svg"
            className="w-full h-fit block scale-x-110"
          />
        </div>
        <div className="flex-1 bg-yellow w-full -mt-1"></div>
      </div>
      <div className="max-w-8xl mx-auto px-4 relative z-10">
        <div className="flex flex-wrap justify-center gap-12  lg:gap-16 relative -top-16 md:-top-32 ">
          {categories.map(cat => (
            <div
              key={cat.id}
              className="flex flex-col items-center cursor-pointer group -mt-4 "
            >
              <div
                className={`relative w-28 h-28 sm:w-36 sm:h-36 md:w-50 md:h-50 flex items-center justify-center
                ${cat.active ? "drop-shadow drop-shadow-orange rounded-full p-1" : ""}`}
              >
                {/* The scalloped background */}
                <div className="absolute inset-1 w-full h-full z-0 flex items-center justify-center">
                  <Image
                    src="/homepage/hero/product-circle.svg"
                    alt="circle background"
                    width={220}
                    height={220}
                    className="object-center w-full h-full "
                  />
                </div>

                {/* The actual category image */}
                <div className="relative mb-14 z-10 w-16 h-20 sm:w-28 sm:h-28 md:w-50 md:h-50 flex items-center justify-center ">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-contain drop-shadow-md"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-col items-center">
                <span
                  className={`text-sm md:text-base font-bold tracking-wide ${cat.active ? "text-brown" : "text-brown/70 group-hover:text-brown"}`}
                >
                  {cat.name}
                </span>
                {cat.active && (
                  <svg
                    width="40"
                    height="12"
                    viewBox="0 0 40 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="mt-1"
                  >
                    <path
                      d="M2 6C6 2 10 10 14 6C18 2 22 10 26 6C30 2 34 10 38 6"
                      stroke="#E63946"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
