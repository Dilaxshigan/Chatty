import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Camera, Mail, User, Shield, Calendar } from "lucide-react";

const ProfilePage = () => {
    const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
    const [selectedImg, setSelectedImg] = useState(null);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onload = async () => {
            const base64Image = reader.result;
            setSelectedImg(base64Image);
            await updateProfile({ profilePic: base64Image });
        };
    };

    return (
        <div className="min-h-screen pt-20 pb-10 bg-base-200/30">
            <div className="max-w-2xl mx-auto px-4">
                <div className="bg-base-100 rounded-3xl p-8 shadow-xl border border-base-300">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold tracking-tight">Your Profile</h1>
                        <p className="text-base-content/60 mt-2">Personalize your chat identity</p>
                    </div>

                    {/* Avatar Upload */}
                    <div className="flex flex-col items-center gap-4 mb-10">
                        <div className="relative group">
                            <div className="size-36 rounded-full overflow-hidden border-4 border-base-100 shadow-2xl transition-all duration-300 group-hover:scale-[1.02]">
                                <img
                                    src={selectedImg || authUser.profilePic || "/avatar.png"}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <label
                                htmlFor="avatar-upload"
                                className={`
                                    absolute bottom-1 right-1 
                                    bg-primary hover:bg-primary/90 hover:scale-110
                                    p-3 rounded-full cursor-pointer 
                                    transition-all duration-200 shadow-lg
                                    ${isUpdatingProfile ? "animate-pulse pointer-events-none" : ""}
                                `}
                            >
                                <Camera className="w-6 h-6 text-primary-content" />
                                <input
                                    type="file"
                                    id="avatar-upload"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    disabled={isUpdatingProfile}
                                />
                            </label>
                        </div>
                        <p className="text-sm font-medium text-base-content/50">
                            {isUpdatingProfile ? "Uploading..." : "Click the camera icon to update your photo"}
                        </p>
                    </div>

                    {/* Info Sections */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-6">
                            <div className="group">
                                <label className="flex items-center gap-2 text-sm font-bold text-base-content/70 px-1 mb-2">
                                    <User className="w-4 h-4" />
                                    Full Name
                                </label>
                                <div className="px-4 py-3.5 bg-base-200/50 rounded-2xl border border-transparent group-focus-within:border-primary/20 transition-all font-medium">
                                    {authUser?.fullName}
                                </div>
                            </div>

                            <div className="group">
                                <label className="flex items-center gap-2 text-sm font-bold text-base-content/70 px-1 mb-2">
                                    <Mail className="w-4 h-4" />
                                    Email Address
                                </label>
                                <div className="px-4 py-3.5 bg-base-200/50 rounded-2xl border border-transparent group-focus-within:border-primary/20 transition-all font-medium">
                                    {authUser?.email}
                                </div>
                            </div>
                        </div>

                        <div className="bg-base-200/30 rounded-3xl p-6 border border-base-300">
                            <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
                                <Shield className="w-5 h-5 text-primary" />
                                Account Security
                            </h2>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between text-xs border-b border-base-300 pb-3">
                                    <span className="flex items-center gap-2 opacity-60">
                                        <Calendar className="w-3.5 h-3.5" />
                                        Member Since
                                    </span>
                                    <span className="font-bold">{authUser.createdAt?.split("T")[0]}</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="flex items-center gap-2 opacity-60">
                                        <div className="size-1.5 rounded-full bg-green-500"></div>
                                        Account Status
                                    </span>
                                    <span className="text-green-500 font-bold">Active</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 pt-6 border-t border-base-300 text-center">
                        <p className="text-xs text-base-content/40 font-medium">
                            Manage your personal information and privacy settings.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
