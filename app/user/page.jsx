import Header from "../../components/Header";
import Footer from "../../components/Footer";
import UserProfileLayout from "../../components/UserProfileLayout";

export default function UserProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden font-poppins">
      <Header />
      
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 md:px-8 py-12 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-brown font-grandstander mb-10 text-center md:text-left">
          My Account
        </h1>
        
        <UserProfileLayout />
      </main>

      <Footer />
    </div>
  );
}
