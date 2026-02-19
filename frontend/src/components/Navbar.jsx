import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, MessageSquare, Settings, User } from "lucide-react";

const Navbar = () => {
    const { logout, authUser } = useAuthStore();

    return (
        <header
            className="bg-base-100/80 border-b border-base-300 fixed w-full top-0 z-40 
            backdrop-blur-xl transition-all duration-300 shadow-sm"
        >
            <div className="container mx-auto px-4 h-16">
                <div className="flex items-center justify-between h-full">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-3 hover:scale-105 transition-all group">
                            <div className="size-10 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shadow-inner">
                                <MessageSquare className="w-6 h-6 text-primary" />
                            </div>
                            <h1 className="text-xl font-extrabold tracking-tighter">CHATTY</h1>
                        </Link>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            to={"/settings"}
                            className="btn btn-sm btn-ghost gap-2 hover:bg-base-200 transition-colors"
                        >
                            <Settings className="w-4 h-4 text-base-content/70" />
                            <span className="hidden sm:inline font-bold text-xs uppercase tracking-wider">Settings</span>
                        </Link>

                        {authUser && (
                            <>
                                <Link to={"/profile"} className="btn btn-sm btn-ghost gap-2 hover:bg-base-200 transition-colors">
                                    <div className="size-6 rounded-full overflow-hidden border border-base-300">
                                        <img src={authUser.profilePic || "/avatar.png"} alt="profile" className="w-full h-full object-cover" />
                                    </div>
                                    <span className="hidden sm:inline font-bold text-xs uppercase tracking-wider">Profile</span>
                                </Link>

                                <div className="h-6 w-px bg-base-300 mx-1 hidden sm:block"></div>

                                <button
                                    className="btn btn-sm btn-error btn-outline gap-2 hover:!text-white border-transparent hover:border-error transition-all"
                                    onClick={logout}
                                >
                                    <LogOut className="size-4" />
                                    <span className="hidden sm:inline font-bold text-xs uppercase tracking-wider">Logout</span>
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};
export default Navbar;
