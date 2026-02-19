import { useChatStore } from "../store/useChatStore";
import { useEffect, useRef } from "react";

import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeletons/MessageSkeleton";
import { useAuthStore } from "../store/useAuthStore";
import { formatMessageTime } from "../lib/utils";

const ChatContainer = () => {
    const {
        messages,
        getMessages,
        isMessagesLoading,
        selectedUser,
        subscribeToMessages,
        unsubscribeFromMessages,
    } = useChatStore();
    const { authUser } = useAuthStore();
    const messageEndRef = useRef(null);

    useEffect(() => {
        getMessages(selectedUser._id);

        subscribeToMessages();

        return () => unsubscribeFromMessages();
    }, [selectedUser._id, getMessages, subscribeToMessages, unsubscribeFromMessages]);

    useEffect(() => {
        if (messageEndRef.current && messages) {
            messageEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    if (isMessagesLoading) {
        return (
            <div className="flex-1 flex flex-col overflow-auto bg-base-100/50">
                <ChatHeader />
                <MessageSkeleton />
                <MessageInput />
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col overflow-auto bg-base-100/50 backdrop-blur-sm">
            <ChatHeader />

            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                {messages.map((message) => {
                    const isMyMessage = message.senderId === authUser._id;
                    return (
                        <div
                            key={message._id}
                            className={`flex flex-col ${isMyMessage ? "items-end" : "items-start"}`}
                            ref={messageEndRef}
                        >
                            <div className="flex gap-2 max-w-[85%] sm:max-w-[70%] group">
                                {!isMyMessage && (
                                    <div className="size-8 rounded-full overflow-hidden border self-end flex-shrink-0">
                                        <img
                                            src={selectedUser.profilePic || "/avatar.png"}
                                            alt="profile pic"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                )}

                                <div className="flex flex-col gap-1">
                                    <div
                                        className={`
                                    px-4 py-2.5 rounded-2xl shadow-sm relative
                                    ${isMyMessage
                                                ? "bg-primary text-primary-content rounded-tr-none"
                                                : "bg-base-100 border border-base-300 rounded-tl-none"}
                                `}
                                    >
                                        {message.image && (
                                            <img
                                                src={message.image}
                                                alt="Attachment"
                                                className="max-w-full rounded-lg mb-2 object-cover"
                                            />
                                        )}
                                        {message.text && <p className="text-[14.5px] leading-relaxed">{message.text}</p>}

                                        <div className={`
                                    text-[10px] mt-1 flex items-center gap-1
                                    ${isMyMessage ? "text-primary-content/70 justify-end" : "text-base-content/40"}
                                `}>
                                            {formatMessageTime(message.createdAt)}
                                        </div>
                                    </div>
                                </div>

                                {isMyMessage && (
                                    <div className="size-8 rounded-full overflow-hidden border self-end flex-shrink-0">
                                        <img
                                            src={authUser.profilePic || "/avatar.png"}
                                            alt="profile pic"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>

            <MessageInput />
        </div>
    );
};
export default ChatContainer;
