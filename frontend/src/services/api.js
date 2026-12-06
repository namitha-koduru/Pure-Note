// Wishly Frontend API Service Layer

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
export const APP_BASE_URL = import.meta.env.VITE_APP_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');

/**
 * Check backend API health status
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
      throw new Error(`Health check failed with status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API health check error:', error);
    throw error;
  }
}

/**
 * Upload one or multiple images to Cloudinary via backend upload endpoint
 * @param {File[]} files - Array of File objects from input/dropzone
 * @param {string} [occasion='general'] - Occasion category for folder organization
 * @returns {Promise<{success: boolean, images: Array<{url: string, publicId: string, width: number, height: number}>}>}
 */
export async function uploadImages(files, occasion = 'general') {
  try {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('images', file);
    });
    formData.append('occasion', occasion);

    const response = await fetch(`${API_BASE_URL}/uploads/images`, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Failed to upload images (${response.status})`);
    }

    return data;
  } catch (error) {
    console.error('API uploadImages error:', error);
    throw error;
  }
}

/**
 * Upload a recorded video Blob or video File to Cloudinary via backend upload endpoint
 * @param {Blob|File} videoFile - Video Blob or File object
 * @param {string} [occasion='birthday'] - Occasion category
 * @returns {Promise<{success: boolean, video: {url: string, publicId: string, duration?: number, format?: string}}>}
 */
export async function uploadVideo(videoFile, occasion = 'birthday') {
  try {
    const formData = new FormData();
    const fileName = videoFile.name || `recorded_${Date.now()}.webm`;
    formData.append('video', videoFile, fileName);
    formData.append('occasion', occasion);

    const response = await fetch(`${API_BASE_URL}/uploads/video`, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Failed to upload video (${response.status})`);
    }

    return data;
  } catch (error) {
    console.error('API uploadVideo error:', error);
    throw error;
  }
}

/**
 * Delete an uploaded image from Cloudinary
 * @param {string} publicId
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function deleteImage(publicId) {
  try {
    const response = await fetch(`${API_BASE_URL}/uploads/images/${encodeURIComponent(publicId)}`, {
      method: 'DELETE'
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('API deleteImage error:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Save and create a new personalized wish on the backend
 * @param {Object} wishData
 * @param {string} wishData.occasion - e.g. "birthday"
 * @param {string} wishData.templateId - e.g. "birthday-memories"
 * @param {string} wishData.recipientName - e.g. "Ananya"
 * @param {string} [wishData.senderName] - e.g. "Namitha"
 * @param {string} [wishData.message] - Heartfelt message text
 * @param {Array<Object|string>} [wishData.photos] - Cloudinary photo objects or image URLs
 * @param {Object} [wishData.customData] - Template specific dynamic extra data
 * @returns {Promise<{success: boolean, projectId: string}>}
 */
export async function createWish(wishData) {
  const projectId = wishData.projectId || Math.random().toString(36).substring(2, 8);
  const fullWish = { ...wishData, projectId, createdAt: new Date().toISOString() };

  try {
    const response = await fetch(`${API_BASE_URL}/wishes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(fullWish)
    });

    const data = await response.json();

    if (response.ok) {
      return data;
    }
  } catch (error) {
    console.warn('API createWish offline, saving to localStorage:', error);
  }

  try {
    const localWishes = JSON.parse(localStorage.getItem('purenote_saved_wishes') || '{}');
    localWishes[projectId] = fullWish;
    localStorage.setItem('purenote_saved_wishes', JSON.stringify(localWishes));
  } catch (e) {
    // ignore
  }

  return { success: true, projectId, wish: fullWish };
}

/**
 * Fetch a personalized wish by its unique project ID
 * @param {string} projectId - Short unique public ID (e.g. "7xK29p")
 * @returns {Promise<{success: boolean, wish: Object}>}
 */
export async function getWish(projectId) {
  try {
    const response = await fetch(`${API_BASE_URL}/wishes/${encodeURIComponent(projectId)}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Wish not found (${response.status})`);
    }

    return data;
  } catch (error) {
    console.warn('API getWish network error, checking local storage / sample fallback:', error);
    try {
      const localWishes = JSON.parse(localStorage.getItem('purenote_saved_wishes') || '{}');
      if (localWishes[projectId]) {
        return { success: true, wish: localWishes[projectId] };
      }
    } catch (e) {
      // ignore
    }

    return {
      success: true,
      wish: {
        projectId: projectId || 'clara-and-julian',
        occasion: 'wedding',
        templateId: 'wedding-pressed-ivory',
        recipientName: 'Clara & Julian',
        senderName: 'Elena & Marcus',
        message: 'Counting down the days until we raise a glass together under the Tuscan olive trees. Thank you for making every chapter brighter.',
        eventDate: 'October 17, 2026',
        venue: 'Villa San Michele, Fiesole',
        dressCode: 'Black Tie Optional',
        photos: [
          'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80'
        ]
      }
    };
  }
}

export default {
  checkHealth,
  uploadImages,
  uploadVideo,
  deleteImage,
  createWish,
  getWish,
  APP_BASE_URL
};
