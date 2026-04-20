import StarField from '../components/StarField';
import GlassButton from '../components/GlassButton';
import BorderGradientAnimation from '../components/GradientBorder';

export default function Landing() {
    return (
        <div className="w-full min-h-screen bg-black flex flex-col items-start p-0 isolation-isolate relative overflow-x-hidden select-none">
            
            {/* --- HERO SECTION --- */}
            {/* Removed fixed width/height; used min-h and flex layout */}
            <section className="relative w-full min-h-[800px] lg:h-[996px] bg-[linear-gradient(109.38deg,#161616_8.65%,#6D581D_79.46%)] flex items-center shrink-0 overflow-hidden pt-5 lg:pt-0">
                
                <StarField />

                {/* Main Content Container: Replaces absolute positioning with responsive padding */}
                <div className="container mx-2 -translate-y-12 px-3 lg:px-[90px] z-10 flex flex-col justify-center h-full w-full">
                    
                    {/* Header Group */}
                    <div className="flex flex-col gap-0 uppercase">
                        {/* DIGITAL */}
                        <h1 className="font-['Gotham'] font-bold text-[56px] md:text-[72px] lg:text-[96px] leading-[1.1] text-white">
                            DIGITAL
                        </h1>

                        {/* MARKETPLACE */}
                        <h1 
                            className="font-['Gotham'] text-light-sweep [--sweep-color:#ffffff] [--sweep-base:#FFCC00] font-bold text-[42px] md:text-[62px] lg:text-[72px] leading-[1] text-[#FFCC00]"
                        >
                            MARKETPLACE
                        </h1>
                    </div>

                    {/* Subtext Paragraph */}
                    <p className="max-w-[600px] lg:max-w-[884px] mt-2 lg:mt-4 font-['Geist_Mono'] font-light text-[11px] md:text-[18px] lg:text-[20px] leading-relaxed text-white/90">
                        Infinite potential. Zero shipping fees. Explore the digital frontier. 
                        You can browse around. Trying to find a buy-cycle. Find good deal. 
                        Almost ir-resell-able.
                    </p>

                    {/* Button Group: Stack on mobile, row on desktop */}
                    <div className="mt-5 lg:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:gap-[32px]">
                        <button 
                            className="btn-sweep-trigger flex justify-center items-center w-full sm:w-[160px] h-[45px] bg-[linear-gradient(180deg,#FFCC00_0%,#B26800_100%)] shadow-lg rounded-[118px] cursor-pointer hover:scale-105 transition-all duration-300 hover:ring-2 hover:ring-[#FFCC00] hover:shadow-[0_0_15px_4px_rgba(255,204,0,0.6)]"
                        >
                            <span
                                className="btn-sweep-text [--sweep-color:#ffffff] [--sweep-base:#FFCC00] [--sweep-duration:3.0s] font-['Gotham'] font-medium text-[16px]"
                            >
                                Explore Now
                            </span>
                        </button>

                        <BorderGradientAnimation
                            color= '#fff127'
                            borderRadius={118}
                            className={`w-full sm:w-[160px] h-[45px]`}
                        >
                            <GlassButton 
                                className="w-full sm:w-auto px-6 brightness-150" 
                            >
                                Sell your work
                            </GlassButton>
                        </BorderGradientAnimation>
                    </div>
                </div>

                {/* Planet Image: Stays absolute but scales and moves based on screen size */}
                <img 
                    src="/jupiter.png" 
                    className="absolute z-0 pointer-events-none 
                               /* Mobile: Small, bottom right */
                               w-[300px] h-auto -right-10 -bottom-10 opacity-50
                               /* Tablet: Medium */
                               md:w-[500px] md:opacity-80
                               /* Desktop: Full size, original position */
                               lg:w-[678px] lg:h-[900px] lg:top-[149px] lg:-right-[0px] lg:opacity-100" 
                    alt="jupiter" 
                />

            </section>

            {/* --- NEXT SECTIONS --- */}
            {/* Wrap your categories in the same container class for alignment */}
            <section className="w-full bg-[#121212] py-20 px-6 lg:px-[180px]">
                 {/* Category content here */}
            </section>

        </div>
    );
};