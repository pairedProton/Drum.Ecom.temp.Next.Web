import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative w-full pt-48 md:pt-64 mt-24 flex flex-col justify-between min-h-screen">
      {/* Background and Wave */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none flex flex-col">
        <div className="w-full relative leading-none">
          <img 
            src="/footer/footerbg.svg" 
            alt="Footer Wave" 
            className="w-full h-auto block " 
          />
        </div>
        <div className="flex-1 bg-yellow w-full -mt-1"></div>
      </div>

      {/* Bull sitting on the wave */}
      <div className="absolute top-16 md:top-24 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 md:w-64 lg:w-72 z-20 pointer-events-none">
        <Image 
          src="/footer/bullsitting.svg"
          alt="Bull Mascot"
          width={300}
          height={300}
          className="w-full h-auto drop-shadow-xl"
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-8 pb-16 flex flex-col lg:flex-row gap-12 lg:gap-24 justify-between mt-12">
        {/* Left: Logo & Name */}
        <div className="flex flex-col items-center lg:items-start shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-40 h-40 shrink-0">
              <img src="/footer/darklogo.svg" alt="Taurus Logo" className="w-full h-full object-contain" />
            </div>
  
          </div>
        </div>

        {/* Center/Right: Links */}
        <div className="flex flex-col sm:flex-row gap-12 justify-between flex-1 w-full flex-wrap lg:flex-nowrap">
          {/* Quick Links */}
          <div className="flex flex-col gap-4 text-center sm:text-left flex-1 min-w-[150px]">
            <h4 className="font-bold text-brown text-lg mb-2">Quick Links</h4>
            <a href="#" className="text-brown/80 hover:text-brown transition-colors">Shop All</a>
            <a href="#" className="text-brown/80 hover:text-brown transition-colors">Our Vision & Mission</a>
            <a href="#" className="text-brown/80 hover:text-brown transition-colors">Store Locator</a>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-4 text-center sm:text-left flex-1 min-w-[150px]">
            <h4 className="font-bold text-brown text-lg mb-2">Support</h4>
            <a href="#" className="text-brown/80 hover:text-brown transition-colors">Track Your Order</a>
            <a href="#" className="text-brown/80 hover:text-brown transition-colors">Terms & Conditions</a>
            <a href="#" className="text-brown/80 hover:text-brown transition-colors">Privacy Policy</a>
            <a href="#" className="text-brown/80 hover:text-brown transition-colors">Contact Us</a>
          </div>

          {/* Other & Socials */}
          <div className="flex flex-col gap-4 text-center sm:text-left items-center sm:items-start flex-1 min-w-[200px]">
            <h4 className="font-bold text-brown text-lg mb-2">Other</h4>
            <a href="#" className="text-brown/80 hover:text-brown transition-colors">Quality Certification</a>
            <a href="#" className="text-brown/80 hover:text-brown transition-colors">FAQs</a>
            
            {/* Social Placeholders */}
            <div className="flex gap-3 mt-8 justify-center sm:justify-start">
              {[1, 2, 3, 4, 5].map((item) => (
                <a key={item} href="#" className="w-10 h-10 rounded-lg bg-[#FCE979]/80 hover:bg-[#FCE979] transition-colors shadow-sm"></a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 w-full bg-[#64422D] py-4 flex justify-center items-center mt-auto">
        <p className="text-white text-sm font-bold tracking-wide">COPYRIGHT ISSUED IN 2026</p>
      </div>
    </footer>
  );
}
