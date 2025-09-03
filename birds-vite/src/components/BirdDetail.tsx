import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_BIRD, ADD_NOTE } from '../lib/queries';
import type { Bird } from '../types';
import NoteModal from './NoteModal';
import ImageZoom from './ImageZoom';
import { watermarkImage } from '../lib/watermark';

interface BirdDetailProps {
  birdId: string;
}

const BirdDetail = ({ birdId }: BirdDetailProps) => {
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [watermarkedImageUrl, setWatermarkedImageUrl] = useState<string | null>(null);
  const [isWatermarking, setIsWatermarking] = useState(false);

  const { data: birdData, loading: birdLoading, error: birdError } = useQuery<{ bird: Bird }>(
    GET_BIRD,
    { variables: { id: birdId } }
  );

  const [addNote] = useMutation(ADD_NOTE, {
    onCompleted: () => {
      // Refetch the bird data to get updated notes
      window.location.reload();
    },
  });

  // Watermark the image when bird data is loaded
  useEffect(() => {
    if (birdData?.bird?.image_url) {
      setIsWatermarking(true);
      watermarkImage(birdData.bird.image_url)
        .then((watermarkedUrl) => {
          setWatermarkedImageUrl(watermarkedUrl);
        })
        .catch((error) => {
          console.error('Failed to watermark image:', error);
          setWatermarkedImageUrl(birdData.bird.image_url);
        })
        .finally(() => {
          setIsWatermarking(false);
        });
    }
  }, [birdData?.bird?.image_url]);

  const handleCreateNote = async (comment: string) => {
    try {
      await addNote({ 
        variables: { 
          birdId: birdId, 
          comment: comment, 
          timestamp: Math.floor(Date.now() / 1000) 
        } 
      });
    } catch (error) {
      console.error('Error creating note:', error);
    }
  };

  if (birdLoading) {
    return (
      <div className="p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded mb-6"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (birdError || !birdData?.bird) {
    return (
      <div className="p-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Bird not found</h2>
          <p className="text-gray-600">The bird you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const bird = birdData.bird;
  const notes = bird.notes || [];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Birds / {bird.english_name}
        </h1>
        <button
          onClick={() => setIsNoteModalOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Note
        </button>
      </div>

      {/* Bird Image */}
      <div className="mb-8">
        {bird.image_url ? (
          <div className="relative">
            {isWatermarking ? (
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                  <p className="text-sm text-gray-600">Watermarking image...</p>
                </div>
              </div>
            ) : (
              <ImageZoom
                src={watermarkedImageUrl || bird.image_url}
                alt={bird.english_name}
                className="w-full h-64 rounded-lg overflow-hidden"
              >
                <img
                  src={watermarkedImageUrl || bird.image_url}
                  alt={bird.english_name}
                  className="w-full h-64 object-cover rounded-lg hover:opacity-90 transition-opacity"
                />
              </ImageZoom>
            )}
          </div>
        ) : (
          <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
            <svg
              className="w-16 h-16 text-gray-400"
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

      {/* Notes Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Notes</h2>
        {notes.length > 0 ? (
          <div className="space-y-4">
            {notes.map((note) => (
              <div key={note.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="text-gray-600 text-sm mb-2">{note.comment}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(note.timestamp * 1000).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No notes yet. Add your first note!</p>
        )}
      </div>



      <NoteModal
        isOpen={isNoteModalOpen}
        onClose={() => setIsNoteModalOpen(false)}
        onSubmit={handleCreateNote}
        birdId={birdId}
      />
    </div>
  );
};

export default BirdDetail;
