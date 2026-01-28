import * as FileSystem from 'expo-file-system/legacy';

export const imageToBase64 = async (imageUri: string): Promise<string> => {
    try {
        // Read the image file as base64
        const base64 = await FileSystem.readAsStringAsync(imageUri, {
            encoding: 'base64',
        });

        return base64;
    } catch (error) {
        console.error('Error converting image to base64:', error);
        throw new Error('Failed to process image');
    }
};
