interface ServiceImageProps {
  type: 'flight' | 'hotel' | 'package' | 'tour';
  className?: string;
}

const ServiceImage = ({ type, className = '' }: ServiceImageProps) => {
  const imageUrls = {
    flight: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop',
    hotel: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
    package: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
    tour: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop',
  };

  return (
    <img
      src={imageUrls[type]}
      alt={type}
      className={`w-full h-64 md:h-80 object-cover rounded-lg ${className}`}
      loading="lazy"
    />
  );
};

export default ServiceImage;

