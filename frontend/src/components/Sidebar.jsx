import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { Users, Search } from "lucide-react";

const Sidebar = () => {
    const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
    const { onlineUsers } = useAuthStore();
    const [showOnlineOnly, setShowOnlineOnly] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        getUsers();
    }, [getUsers]);

    const filteredUsers = users.filter((user) => {
        const matchesOnline = showOnlineOnly ? onlineUsers.includes(user._id) : true;
        const matchesSearch = user.fullName.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesOnline && matchesSearch;
    });

    if (isUsersLoading) return <SidebarSkeleton />;

    return (
        <aside className="h-full w-20 lg:w-80 border-r border-base-300 flex flex-col transition-all duration-300 bg-base-100">
            <div className="p-6 border-b border-base-300">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-xl">
                            <Users className="size-6 text-primary" />
                        </div>
                        <span className="font-bold text-xl hidden lg:block tracking-tight">Chats</span>
                    </div>
                </div>

                {/* Search Bar - hidden on mobile */}
                <div className="relative hidden lg:block mb-4">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="size-4 text-base-content/40" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search contacts..."
                        className="input input-bordered input-sm w-full pl-9 rounded-full bg-base-200/50 border-none focus:bg-base-200 transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Online toggle */}
                <div className="hidden lg:flex items-center justify-between px-1">
                    <label className="cursor-pointer flex items-center gap-2 group">
                        <input
                            type="checkbox"
                            checked={showOnlineOnly}
                            onChange={(e) => setShowOnlineOnly(e.target.checked)}
                            className="checkbox checkbox-primary checkbox-xs rounded-md"
                        />
                        <span className="text-xs font-medium text-base-content/70 group-hover:text-base-content transition-colors">
                            Online Only
                        </span>
                    </label>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-green-500/10 text-green-500 rounded-full">
                        {onlineUsers.length - 1} online
                    </span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                        <button
                            key={user._id}
                            onClick={() => setSelectedUser(user)}
                            className={`
                                w-full p-4 flex items-center gap-4
                                hover:bg-base-200 transition-all duration-200 relative
                                ${selectedUser?._id === user._id ? "bg-base-200 shadow-sm" : ""}
                            `}
                        >
                            <div className="relative mx-auto lg:mx-0">
                                <div className="size-12 rounded-full overflow-hidden border-2 border-base-300">
                                    <img
                                        src={user.profilePic || "/avatar.png"}
                                        alt={user.fullName}
                                        className="w-full h-full object-cover"
                                        onError={(e) => { e.target.src = "/avatar.png"; }}
                                    />
                                </div>
                                {onlineUsers.includes(user._id) && (
                                    <span
                                        className="absolute bottom-0 right-0 size-3.5 bg-green-500 
                                        border-2 border-base-100 rounded-full shadow-sm"
                                    />
                                )}
                            </div>

                            {/* User info - only visible on larger screens */}
                            <div className="hidden lg:block text-left flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-0.5">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold truncate text-sm">{user.fullName}</span>
                                        {user.email.includes("bot.com") && (
                                            <span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[8px] font-bold rounded-md uppercase">Bot</span>
                                        )}
                                    </div>
                                    <span className="text-[10px] text-base-content/40 font-medium">12:34 PM</span>
                                </div>
                                <div className="text-xs text-base-content/50 truncate flex items-center gap-1">
                                    {onlineUsers.includes(user._id) ? (
                                        <span className="text-green-500">Active now</span>
                                    ) : (
                                        "Click to chat"
                                    )}
                                </div>
                            </div>

                            {/* Active indicator bar */}
                            {selectedUser?._id === user._id && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                            )}
                        </button>
                    ))
                ) : (
                    <div className="text-center text-zinc-500 py-10 px-4">
                        <Users className="size-10 mx-auto mb-3 opacity-20" />
                        <p className="text-sm font-medium">No users found</p>
                    </div>
                )}
            </div>
        </aside>
    );
};
export default Sidebar;
