export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-linear-to-r from-purple-600 via-purple-500 to-fuchsia-500">
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-40 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Browse Business Names by Industry
        </h1>
        <p className="text-lg md:text-xl text-white max-w-4xl mx-auto leading-relaxed">
          Search for unique business names by industry. Browse our large
          selection of industry specific categories to find the perfect brand
          name for your new business.
        </p>
      </div>

      {/* Large Circular Wave - Moving Left to Right */}
      <div className="absolute bottom-0 left-0 right-0 w-full">
        {/* Layer 1 - Lightest Purple */}
        <svg
          className="absolute bottom-0 w-full"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          style={{ height: "220px" }}
        >
          <path
            fill="#e9d5ff"
            fillOpacity="0.4"
            d="M0,110 Q360,25 720,110 T1440,110 L1440,220 L0,220 Z"
          >
            <animate
              attributeName="d"
              dur="14s"
              repeatCount="indefinite"
              values="
                M0,110 Q360,25 720,110 T1440,110 L1440,220 L0,220 Z;
                M0,110 Q360,195 720,110 T1440,110 L1440,220 L0,220 Z;
                M0,110 Q360,25 720,110 T1440,110 L1440,220 L0,220 Z"
            />
          </path>
        </svg>

        {/* Layer 2 - Light Purple/Pink */}
        <svg
          className="absolute bottom-0 w-full"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          style={{ height: "200px" }}
        >
          <path
            fill="#e9d5ff"
            fillOpacity="0.6"
            d="M0,100 Q360,20 720,100 T1440,100 L1440,200 L0,200 Z"
          >
            <animate
              attributeName="d"
              dur="16s"
              repeatCount="indefinite"
              values="
                M0,100 Q360,20 720,100 T1440,100 L1440,200 L0,200 Z;
                M0,100 Q360,180 720,100 T1440,100 L1440,200 L0,200 Z;
                M0,100 Q360,20 720,100 T1440,100 L1440,200 L0,200 Z"
            />
          </path>
        </svg>

        {/* Layer 3 - Pink Wave */}
        <svg
          className="absolute bottom-0 w-full"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          style={{ height: "180px" }}
        >
          <path
            fill="#f5d0fe"
            fillOpacity="0.75"
            d="M0,90 Q360,30 720,90 T1440,90 L1440,180 L0,180 Z"
          >
            <animate
              attributeName="d"
              dur="18s"
              repeatCount="indefinite"
              values="
                M0,90 Q360,30 720,90 T1440,90 L1440,180 L0,180 Z;
                M0,90 Q360,150 720,90 T1440,90 L1440,180 L0,180 Z;
                M0,90 Q360,30 720,90 T1440,90 L1440,180 L0,180 Z"
            />
          </path>
        </svg>

        {/* Layer 4 - White Bottom Wave - Solid */}
        <svg
          className="absolute bottom-0 w-full"
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          style={{ height: "150px" }}
        >
          <path
            fill="#ffffff"
            d="M0,75 Q360,15 720,75 T1440,75 L1440,150 L0,150 Z"
          >
            <animate
              attributeName="d"
              dur="20s"
              repeatCount="indefinite"
              values="
                M0,75 Q360,15 720,75 T1440,75 L1440,150 L0,150 Z;
                M0,75 Q360,135 720,75 T1440,75 L1440,150 L0,150 Z;
                M0,75 Q360,15 720,75 T1440,75 L1440,150 L0,150 Z"
            />
          </path>
        </svg>
      </div>
    </div>
  );
}
