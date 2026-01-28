import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Alert,
    ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { theme } from '../styles/theme';
import { analyzeFoodImage } from '../services/geminiService';
import { pickImageFromGallery } from '../services/imagePickerService';
import { imageToBase64 } from '../utils/imageProcessor';

type CameraScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Camera'>;
type CameraScreenRouteProp = RouteProp<RootStackParamList, 'Camera'>;

interface Props {
    navigation: CameraScreenNavigationProp;
    route: CameraScreenRouteProp;
}

export default function CameraScreen({ navigation, route }: Props) {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const fromGallery = route.params?.fromGallery;

    useEffect(() => {
        if (fromGallery) {
            handleGalleryPick();
        } else {
            handleCameraLaunch();
        }
    }, [fromGallery]);

    const handleCameraLaunch = async () => {
        try {
            // Request camera permissions
            const { status } = await ImagePicker.requestCameraPermissionsAsync();

            if (status !== 'granted') {
                Alert.alert('Permission Required', 'Camera permission is required to take photos.');
                navigation.goBack();
                return;
            }

            // Launch device's native camera
            const result = await ImagePicker.launchCameraAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: false,
                quality: 1.0,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                await processImage(result.assets[0].uri);
            } else {
                navigation.goBack();
            }
        } catch (error) {
            console.error('Camera launch error:', error);
            Alert.alert('Error', 'Failed to launch camera');
            navigation.goBack();
        }
    };

    const handleGalleryPick = async () => {
        try {
            const imageUri = await pickImageFromGallery();
            if (imageUri) {
                await processImage(imageUri);
            } else {
                navigation.goBack();
            }
        } catch (error) {
            console.error('Gallery pick error:', error);
            Alert.alert('Error', 'Failed to pick image from gallery');
            navigation.goBack();
        }
    };

    const processImage = async (imageUri: string) => {
        setIsAnalyzing(true);
        try {
            // Convert image to base64
            const base64Image = await imageToBase64(imageUri);

            // Analyze with Gemini
            const result = await analyzeFoodImage(base64Image);

            // Navigate to result screen
            navigation.replace('Result', {
                imageUri,
                result,
            });
        } catch (error: any) {
            console.error('Image processing error:', error);
            Alert.alert('Error', error.message || 'Failed to analyze image');
            navigation.goBack();
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Show loading screen while processing
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={styles.loadingText}>
                {isAnalyzing ? 'Analyzing food...' : 'Opening camera...'}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        backgroundColor: theme.colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: theme.spacing.lg,
        fontSize: 18,
        color: theme.colors.text,
        fontWeight: '600',
    },
});
