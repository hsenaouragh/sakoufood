const ActivityCarousel = ({
  images = [],
  imageWidth = '340px',
  imageHeight = '230px',
  speed = 25,
  className = '',
}) => {
  if (!images.length) return null;

  // Duplicate images for seamless infinite scrolling
  const carouselImages = [...images, ...images];

  return (
    <div className={`w-full overflow-hidden py-4 ${className}`}>
      <div
        className="flex w-max animate-scroll hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ '--scroll-speed': `${speed}s` }}
      >
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className="shrink-0 px-3"
            style={{
              width: imageWidth,
              height: imageHeight,
            }}
          >
            <div className="group relative h-full w-full overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-md">
              <img
                src={image}
                alt={`Sakou Food operational activity ${(index % images.length) + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D223F]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityCarousel;
