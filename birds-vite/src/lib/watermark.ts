/**
 * Watermarks an image by sending it to the watermarking API
 * @param imageUrl - The URL of the image to watermark
 * @returns Promise<string> - The watermarked image as a data URL
 */
export const watermarkImage = async (imageUrl: string): Promise<string> => {
  try {
    // Fetch the original image
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.status}`);
    }
    
    const imageBlob = await response.blob();
    
    // Send to watermarking API
    const watermarkResponse = await fetch(
      'https://us-central1-copilot-take-home.cloudfunctions.net/watermark',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          'Content-Length': imageBlob.size.toString(),
        },
        body: imageBlob,
      }
    );
    
    if (!watermarkResponse.ok) {
      throw new Error(`Watermarking failed: ${watermarkResponse.status}`);
    }
    
    // Convert watermarked image to data URL
    const watermarkedBlob = await watermarkResponse.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(watermarkedBlob);
    });
  } catch (error) {
    console.error('Watermarking failed:', error);
    // Fallback to original image
    return imageUrl;
  }
};
