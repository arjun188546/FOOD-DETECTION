import { FoodDetectionResult } from '../types';

// The URL of your secure backend
// Use your laptop's IP address (e.g., http://192.168.1.5:3000) if testing on a physical device
const BACKEND_URL = 'http://localhost:3000/api/analyze-food';

export const analyzeFoodImage = async (imageBase64: string): Promise<FoodDetectionResult> => {
    try {
        const response = await fetch(BACKEND_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ imageBase64 }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to analyze image through backend');
        }

        const foodData: FoodDetectionResult = await response.json();
        return foodData;

    } catch (error) {
        console.error('Error analyzing image via Backend:', error);
        throw new Error('Failed to analyze image. Please ensure the backend server is running.');
    }
};
