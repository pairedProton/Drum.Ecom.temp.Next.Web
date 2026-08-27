import { Leaf, ShieldCheck, Award, Truck } from "lucide-react";

export default function FeatureHighlights() {
  const features = [
    {
      id: 1,
      icon: <Leaf size={40} className="text-brown mb-4" strokeWidth={1.2} />,
      title: "Good & Natural",
      desc: "for a Better You",
    },
    {
      id: 2,
      icon: <ShieldCheck size={40} className="text-brown mb-4" strokeWidth={1.2} />,
      title: "Trusted",
      desc: "Community",
    },
    {
      id: 3,
      icon: <Award size={40} className="text-brown mb-4" strokeWidth={1.2} />,
      title: "Premium &",
      desc: "Quality Assured",
    },
    {
      id: 4,
      icon: <Truck size={40} className="text-brown mb-4" strokeWidth={1.2} />,
      title: "Genuine Pricing.",
      desc: "Hassle-Free Delivery.",
    },
  ];

  return (
    <section className="w-full bg-[#FDF8E6] py-16 px-4 z-10 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {features.map((feature) => (
            <div key={feature.id} className="flex flex-col items-center justify-center p-4">
              {feature.icon}
              <h3 className="text-lg font-bold text-brown tracking-wide font-grandstander leading-snug">
                {feature.title}
                <br />
                {feature.desc}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
