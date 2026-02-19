import { THEMES } from "../constants";
import { useThemeStore } from "../store/useThemeStore";
import { Send, Palette } from "lucide-react";

const PREVIEW_MESSAGES = [
    { id: 1, content: "Hey! How's it going?", isSent: false },
    { id: 2, content: "I'm doing great! Just working on some new features.", isSent: true },
];

const SettingsPage = () => {
    const { theme, setTheme } = useThemeStore();

    return (
        <div className="min-h-screen pt-24 pb-12 bg-base-200/30">
            <div className="max-w-5xl mx-auto px-4">
                <div className="grid lg:grid-cols-[1fr_350px] gap-8">
                    {/* Theme Selection */}
                    <div className="space-y-8">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-primary/10 rounded-xl">
                                    <Palette className="w-6 h-6 text-primary" />
                                </div>
                                <h1 className="text-3xl font-extrabold tracking-tight">Appearance</h1>
                            </div>
                            <p className="text-base-content/60 font-medium">Choose a theme that matches your vibe</p>
                        </div>

                        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
                            {THEMES.map((t) => (
                                <button
                                    key={t}
                                    className={`
                                        group flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all
                                        ${theme === t ? "bg-base-300 ring-2 ring-primary" : "hover:bg-base-200/50"}
                                    `}
                                    onClick={() => setTheme(t)}
                                >
                                    <div className="relative h-12 w-full rounded-lg overflow-hidden" data-theme={t}>
                                        <div className="absolute inset-0 grid grid-cols-4 gap-px p-1">
                                            <div className="rounded bg-primary"></div>
                                            <div className="rounded bg-secondary"></div>
                                            <div className="rounded bg-accent"></div>
                                            <div className="rounded bg-neutral"></div>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-bold truncate w-full text-center uppercase tracking-tighter">
                                        {t}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Preview Section */}
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold px-1">Preview</h2>
                        <div className="rounded-3xl border border-base-300 bg-base-100 shadow-2xl overflow-hidden">
                            <div className="p-4 bg-base-200 border-b border-base-300">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-content font-bold">
                                        JD
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm">John Doe</h3>
                                        <p className="text-[10px] text-base-content/50">Online</p>
                                    </div>
                                </div>
                            </div>

                            {/* Chat Preview */}
                            <div className="p-4 space-y-4 min-h-[250px] max-h-[250px] overflow-y-auto bg-base-100">
                                {PREVIEW_MESSAGES.map((m) => (
                                    <div key={m.id} className={`flex ${m.isSent ? "justify-end" : "justify-start"}`}>
                                        <div
                                            className={`
                                                max-w-[80%] rounded-2xl p-3 shadow-sm
                                                ${m.isSent ? "bg-primary text-primary-content rounded-tr-none" : "bg-base-200 rounded-tl-none"}
                                            `}
                                        >
                                            <p className="text-xs leading-relaxed">{m.content}</p>
                                            <p className={`text-[8px] mt-1.5 ${m.isSent ? "text-primary-content/70" : "text-base-content/40"}`}>
                                                12:00 PM
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Input Preview */}
                            <div className="p-4 border-t border-base-300 bg-base-100">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        className="input input-bordered input-sm flex-1 rounded-full text-xs"
                                        placeholder="Type a message..."
                                        readOnly
                                    />
                                    <button className="btn btn-primary btn-sm btn-circle">
                                        <Send size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
