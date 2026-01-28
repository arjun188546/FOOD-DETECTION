import * as ImagePicker from 'expo-image-picker';

export const pickImageFromGallery = async (): Promise<string | null> => {
    try {
        // Request permission to access media library
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== 'granted') {
            alert('Sorry, we need camera roll permissions to select images!');
            return null;
        }

        // Launch image picker
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: false, // No cropping - use full image
            quality: 1.0, // High quality for better AI detection
        });

        if (!result.canceled && result.assets && result.assets.length > 0) {
            return result.assets[0].uri;
        }

        return null;
    } catch (error) {
        console.error('Error picking image:', error);
        throw new Error('Failed to pick image from gallery');
    }
};
