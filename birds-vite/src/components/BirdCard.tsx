import { Link } from 'react-router-dom';
import type { Bird } from '../types';
import ImageZoom from './ImageZoom';

interface BirdCardProps {
  bird: Bird;
}

const BirdCard = ({ bird }: BirdCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
      <div className="aspect-square overflow-hidden rounded-t-lg">
        {bird.image_url ? (
          <ImageZoom
            src={bird.image_url}
            alt={bird.english_name}
            className="w-full h-full"
          >
            <img
              src={bird.image_url}
              alt={bird.english_name}
              className="w-full h-full object-cover hover:opacity-90 transition-opacity"
            />
          </ImageZoom>
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>
      <Link to={`/bird/${bird.id}`} className="block p-4 hover:bg-gray-50 transition-colors">
        <h3 className="font-semibold text-gray-900 text-lg mb-1">
          {bird.english_name}
        </h3>
        <p className="text-blue-600 text-sm">
          {bird.latin_name}
        </p>
      </Link>
    </div>
  );
};

export default BirdCard;
