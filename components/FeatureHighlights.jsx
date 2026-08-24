import { Leaf, FlaskConical, HeartHandshake } from "lucide-react";

export default function FeatureHighlights() {
  const features = [
    {
      id: 1,
      icon: <Leaf size={32} className="text-brown mb-4" strokeWidth={1.5} />,
      title: "100% Natural",
      desc: "Pure from soil to shelf.",
    },
    {
      id: 2,
      icon: <FlaskConical size={32} className="text-brown mb-4" strokeWidth={1.5} />,
      title: "No Chemicals",
      desc: "Zero synthetic fillers or additives.",
    },
    {
      id: 3,
      icon: <HeartHandshake size={32} className="text-brown mb-4" strokeWidth={1.5} />,
      title: "Ethically Sourced",
      desc: "Direct partnerships with local farmers.",
    },
  ];

  return (
    <section className="w-full bg-[#FDF8E6] py-16 px-4 z-10 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {features.map((feature) => (
            <div key={feature.id} className="flex flex-col items-center justify-center p-4">
              {feature.icon}
              <h3 className="text-xl font-bold text-brown mb-2 tracking-wide font-grandstander">{feature.title}</h3>
              <p className="text-brown/70 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
