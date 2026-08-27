"use client";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import UserProfileLayout from "../../components/UserProfileLayout";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function UserProfilePage() {
  const { isAuthenticated, loading } = useSelector((state) => state.auth);
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, loading, router]);

  if (loading || !isAuthenticated) {
    return (
      <div className="flex flex-col min-h-screen bg-background font-poppins">
        <Header />
        <main className="flex-1 w-full flex items-center justify-center">
          <Loader2 className="animate-spin text-[#F26B3A]" size={48} />
        </main>
        <Footer />
      </div>
    );
  }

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
