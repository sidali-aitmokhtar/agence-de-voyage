interface DestinationCardProps {
  name: string;
  image: string;
  className?: string;
}

const DestinationCard = ({ name, image, className = '' }: DestinationCardProps) => {
  return (
    <div className={`relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow group ${className}`}>
      <img
        src={image}
        alt={name}
        className="w-full h-56 sm:h-64 md:h-80 object-cover group-hover:scale-110 transition-transform duration-300"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
          <h3 className="text-xl sm:text-2xl font-bold text-white">{name}</h3>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;

