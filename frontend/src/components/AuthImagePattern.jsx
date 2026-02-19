const AuthImagePattern = ({ title, subtitle }) => {
    return (
        <div className="hidden lg:flex items-center justify-center bg-base-200/50 p-12 overflow-hidden relative">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>

            <div className="max-w-md text-center z-10">
                <div className="grid grid-cols-3 gap-4 mb-10">
                    {[...Array(9)].map((_, i) => (
                        <div
                            key={i}
                            className={`aspect-square rounded-3xl bg-primary/10 shadow-sm border border-primary/5
                            ${i % 2 === 0 ? "animate-pulse scale-105" : "hover:scale-110 transition-transform duration-500"}
                            `}
                        />
                    ))}
                </div>
                <h2 className="text-3xl font-extrabold mb-4 tracking-tight">{title}</h2>
                <p className="text-base-content/70 leading-relaxed">{subtitle}</p>
            </div>
        </div>
    );
};

export default AuthImagePattern;
