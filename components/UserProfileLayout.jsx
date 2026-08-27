"use client";
import { useState } from "react";
import { 
  User, Package, MapPin, CreditCard, HelpCircle, LogOut, 
  ChevronRight, Edit2, Plus, Clock, CheckCircle2, Save, X
} from "lucide-react";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { logout, updateAccountAPI } from "../store/authSlice";

export default function UserProfileLayout() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    dob: user?.dob || "",
  });

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = () => {
    dispatch(updateAccountAPI(editForm)).then(() => {
      setIsEditing(false);
    });
  };

  const tabs = [
    { id: "profile", label: "Personal Info", icon: User },
    { id: "orders", label: "My Orders", icon: Package },
    { id: "addresses", label: "Saved Addresses", icon: MapPin },
    { id: "payments", label: "Payment Methods", icon: CreditCard },
    { id: "help", label: "Need Help?", icon: HelpCircle },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-8 lg:gap-12 min-h-[600px]">
      
      {/* Sidebar Navigation */}
      <div className="w-full md:w-1/3 lg:w-1/4 shrink-0">
        <div className="bg-[#FDF8E6] rounded-[2rem] p-6 border border-brown/10 shadow-sm sticky top-24">
          
          {/* User Brief */}
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-brown/10">
            <div className="w-14 h-14 bg-[#F26B3A] text-white rounded-full flex items-center justify-center font-bold text-xl font-grandstander shadow-inner uppercase">
              {user?.first_name?.[0] || user?.phone?.[0] || "U"}
            </div>
            <div>
              <h2 className="font-bold text-brown text-lg">{user?.first_name} {user?.last_name}</h2>
              <p className="text-brown/60 text-xs">{user?.email || user?.phone}</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-between w-full p-4 rounded-2xl transition-all duration-200 group ${
                    isActive 
                      ? "bg-white border border-[#F26B3A]/30 shadow-sm text-[#F26B3A]" 
                      : "hover:bg-white border border-transparent text-brown/70 hover:text-brown"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={20} className={isActive ? "text-[#F26B3A]" : "text-brown/50 group-hover:text-brown transition-colors"} />
                    <span className="font-bold text-sm">{tab.label}</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${isActive ? "translate-x-1" : "opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0"}`} />
                </button>
              );
            })}
            
            <button 
              onClick={() => dispatch(logout())}
              className="flex items-center gap-3 w-full p-4 rounded-2xl text-red-500 hover:bg-red-50 mt-4 transition-colors"
            >
              <LogOut size={20} />
              <span className="font-bold text-sm">Logout</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="w-full md:w-2/3 lg:w-3/4">
        <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-brown/10 shadow-sm h-full relative overflow-hidden">
          
          {/* Decorative background shape */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FDF8E6] rounded-full blur-3xl -z-10 opacity-60 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

          {activeTab === "profile" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-3xl font-bold text-brown font-grandstander">Personal Information</h3>
                {!isEditing ? (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="text-[#F26B3A] font-bold text-sm flex items-center gap-2 bg-[#F26B3A]/10 px-4 py-2 rounded-full hover:bg-[#F26B3A]/20 transition-colors"
                  >
                    <Edit2 size={14} /> Edit Profile
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setIsEditing(false)}
                      className="text-brown/60 font-bold text-sm flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors"
                    >
                      <X size={14} /> Cancel
                    </button>
                    <button 
                      onClick={handleSaveProfile}
                      className="text-white font-bold text-sm flex items-center gap-2 bg-[#F26B3A] px-4 py-2 rounded-full hover:bg-[#F26B3A]/90 transition-colors shadow-md"
                    >
                      <Save size={14} /> Save
                    </button>
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
                <div>
                  <label className="block text-xs font-bold text-brown/50 uppercase tracking-wider mb-2">First Name</label>
                  {isEditing ? (
                    <input type="text" name="first_name" value={editForm.first_name} onChange={handleEditChange} className="w-full text-brown font-medium bg-white p-4 rounded-xl border border-brown/20 focus:outline-none focus:border-[#F26B3A]" />
                  ) : (
                    <p className="text-brown font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">{user?.first_name || "-"}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-bold text-brown/50 uppercase tracking-wider mb-2">Last Name</label>
                  {isEditing ? (
                    <input type="text" name="last_name" value={editForm.last_name} onChange={handleEditChange} className="w-full text-brown font-medium bg-white p-4 rounded-xl border border-brown/20 focus:outline-none focus:border-[#F26B3A]" />
                  ) : (
                    <p className="text-brown font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">{user?.last_name || "-"}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-bold text-brown/50 uppercase tracking-wider mb-2">Email Address</label>
                  {isEditing ? (
                    <input type="email" name="email" value={editForm.email} onChange={handleEditChange} className="w-full text-brown font-medium bg-white p-4 rounded-xl border border-brown/20 focus:outline-none focus:border-[#F26B3A]" />
                  ) : (
                    <p className="text-brown font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">{user?.email || "-"}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-bold text-brown/50 uppercase tracking-wider mb-2">Phone Number</label>
                  {isEditing ? (
                    <input type="tel" name="phone" value={editForm.phone} onChange={handleEditChange} className="w-full text-brown font-medium bg-white p-4 rounded-xl border border-brown/20 focus:outline-none focus:border-[#F26B3A]" />
                  ) : (
                    <p className="text-brown font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">{user?.phone || "-"}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-brown/50 uppercase tracking-wider mb-2">Date of Birth</label>
                  {isEditing ? (
                    <input type="date" name="dob" value={editForm.dob} onChange={handleEditChange} className="w-full text-brown font-medium bg-white p-4 rounded-xl border border-brown/20 focus:outline-none focus:border-[#F26B3A]" />
                  ) : (
                    <p className="text-brown font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">{user?.dob || "-"}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-3xl font-bold text-brown font-grandstander mb-8">My Orders</h3>
              
              <div className="flex flex-col gap-6">
                {/* Order 1 */}
                <div className="border border-brown/10 rounded-2xl p-6 hover:shadow-md transition-shadow bg-white">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 pb-6 border-b border-brown/5">
                    <div>
                      <p className="text-xs font-bold text-brown/50 uppercase tracking-wider mb-1">Order #TN-123456</p>
                      <p className="text-sm font-medium text-brown">Placed on Aug 15, 2026</p>
                    </div>
                    <div className="bg-[#378543]/10 text-[#378543] px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold">
                      <CheckCircle2 size={16} /> Delivered
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-[#FDF8E6] rounded-xl flex items-center justify-center p-2 shrink-0 border border-brown/5">
                      <Image src="/products/images/pista.png" alt="Product" width={60} height={60} className="object-contain" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-brown text-lg">Shelled Pistachios</h4>
                      <p className="text-sm text-brown/60 mb-2">Qty: 2 • 750g</p>
                      <p className="font-bold text-brown">₹ 698.00</p>
                    </div>
                    <button className="hidden sm:block border border-brown text-brown font-bold text-xs px-6 py-3 rounded-full hover:bg-brown hover:text-white transition-colors">
                      TRACK ORDER
                    </button>
                  </div>
                </div>

                {/* Order 2 */}
                <div className="border border-brown/10 rounded-2xl p-6 hover:shadow-md transition-shadow bg-white">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 pb-6 border-b border-brown/5">
                    <div>
                      <p className="text-xs font-bold text-brown/50 uppercase tracking-wider mb-1">Order #TN-123457</p>
                      <p className="text-sm font-medium text-brown">Placed on Aug 18, 2026</p>
                    </div>
                    <div className="bg-yellow/20 text-brown px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold">
                      <Clock size={16} /> Processing
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-[#FDF8E6] rounded-xl flex items-center justify-center p-2 shrink-0 border border-brown/5">
                      <Image src="/products/images/almonds.png" alt="Product" width={60} height={60} className="object-contain" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-brown text-lg">Hibiscus Tea</h4>
                      <p className="text-sm text-brown/60 mb-2">Qty: 1 • 500g</p>
                      <p className="font-bold text-brown">₹ 299.00</p>
                    </div>
                    <button className="hidden sm:block border border-brown text-brown font-bold text-xs px-6 py-3 rounded-full hover:bg-brown hover:text-white transition-colors">
                      TRACK ORDER
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-3xl font-bold text-brown font-grandstander">Saved Addresses</h3>
                <button className="bg-[#F26B3A] text-white font-bold text-sm flex items-center gap-2 px-5 py-2.5 rounded-full hover:bg-[#F26B3A]/90 transition-colors shadow-md">
                  <Plus size={16} /> Add New
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Address Card 1 */}
                <div className="border-2 border-[#F26B3A] rounded-2xl p-6 bg-orange-50/30 relative">
                  <div className="absolute top-4 right-4 bg-[#F26B3A] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    Default
                  </div>
                  <h4 className="font-bold text-brown text-lg mb-2">Home</h4>
                  <p className="text-brown/70 text-sm leading-relaxed mb-6">
                    Vinay Kumar<br/>
                    123 Wellness Avenue, Suite 4B<br/>
                    Koramangala, Bengaluru<br/>
                    Karnataka 560034<br/>
                    India
                  </p>
                  <div className="flex gap-4">
                    <button className="text-[#F26B3A] font-bold text-xs uppercase tracking-wider hover:underline">Edit</button>
                    <button className="text-brown/40 font-bold text-xs uppercase tracking-wider hover:text-red-500 hover:underline">Delete</button>
                  </div>
                </div>

                {/* Address Card 2 */}
                <div className="border border-brown/20 rounded-2xl p-6 bg-white hover:border-brown/40 transition-colors">
                  <h4 className="font-bold text-brown text-lg mb-2">Office</h4>
                  <p className="text-brown/70 text-sm leading-relaxed mb-6">
                    Vinay Kumar<br/>
                    Tech Park, Tower C, 9th Floor<br/>
                    Whitefield, Bengaluru<br/>
                    Karnataka 560066<br/>
                    India
                  </p>
                  <div className="flex gap-4">
                    <button className="text-brown font-bold text-xs uppercase tracking-wider hover:underline">Edit</button>
                    <button className="text-brown/40 font-bold text-xs uppercase tracking-wider hover:text-red-500 hover:underline">Delete</button>
                    <button className="text-[#F26B3A] font-bold text-xs uppercase tracking-wider ml-auto hover:underline">Set Default</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "payments" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-3xl font-bold text-brown font-grandstander mb-8">Payment Methods</h3>
              <p className="text-brown/60 mb-8">Manage your saved cards and UPI IDs for faster checkout.</p>
              
              <div className="border border-brown/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center bg-gray-50/50 min-h-[200px]">
                <CreditCard size={48} className="text-brown/20 mb-4" />
                <h4 className="font-bold text-brown text-lg mb-2">No saved payment methods</h4>
                <p className="text-sm text-brown/60 mb-6">You haven't saved any cards or UPI IDs yet.</p>
                <button className="border border-brown text-brown font-bold text-sm px-6 py-3 rounded-full hover:bg-brown hover:text-white transition-colors">
                  Add Payment Method
                </button>
              </div>
            </div>
          )}

          {activeTab === "help" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-3xl font-bold text-brown font-grandstander mb-8">Need Help?</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="bg-[#FDF8E6] p-6 rounded-2xl border border-brown/5">
                  <h4 className="font-bold text-brown mb-2">Track an Order</h4>
                  <p className="text-sm text-brown/70 mb-4">Check the status of your recent shipments.</p>
                  <button className="text-[#F26B3A] font-bold text-sm hover:underline">Track Now →</button>
                </div>
                <div className="bg-[#FDF8E6] p-6 rounded-2xl border border-brown/5">
                  <h4 className="font-bold text-brown mb-2">Returns & Refunds</h4>
                  <p className="text-sm text-brown/70 mb-4">Learn about our 15-day return policy.</p>
                  <button className="text-[#F26B3A] font-bold text-sm hover:underline">View Policy →</button>
                </div>
              </div>

              <h4 className="font-bold text-brown text-lg mb-4">Contact Support</h4>
              <div className="bg-white border border-brown/10 rounded-2xl p-6">
                <p className="text-brown/70 text-sm mb-6">Our team is available Monday to Friday, 9 AM to 6 PM.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-brown text-white font-bold text-sm py-3 rounded-full hover:bg-brown/90 transition-colors shadow-md">
                    Email Us
                  </button>
                  <button className="flex-1 border border-brown text-brown font-bold text-sm py-3 rounded-full hover:bg-brown hover:text-white transition-colors">
                    Call Support
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
