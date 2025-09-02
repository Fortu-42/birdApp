import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_BIRDS } from '../lib/queries';
import type { BirdsResponse } from '../types';
import SearchBar from '../components/SearchBar';
import BirdCard from '../components/BirdCard';

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const { data, loading, error } = useQuery<BirdsResponse>(GET_BIRDS);

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse">
          <div className="h-12 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="h-10 bg-gray-200 rounded mb-6"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error loading birds</h2>
          <p className="text-gray-600">There was a problem loading the birds. Please try again.</p>
        </div>
      </div>
    );
  }

  const birds = data?.birds || [];

  // Filter birds based on search term
  const filteredBirds = birds.filter(bird => {
    if (!searchTerm.trim()) return true;
    
    const searchLower = searchTerm.toLowerCase();
    return (
      bird.english_name.toLowerCase().includes(searchLower) ||
      bird.latin_name.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Birds</h1>
      
      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search for birds"
      />

      {filteredBirds.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredBirds.map((bird) => (
            <BirdCard key={bird.id} bird={bird} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <svg
            className="w-16 h-16 text-gray-400 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No birds found</h3>
          <p className="text-gray-500">
            {searchTerm ? 'Try adjusting your search terms.' : 'No birds available at the moment.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default HomePage;
