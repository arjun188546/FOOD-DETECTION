import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { theme } from '../styles/theme';
import { Ionicons } from '@expo/vector-icons';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
    navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: Props) {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
            <View style={styles.content}>
                {/* Header with bold yellow accent */}
                <View style={styles.header}>
                    <View style={styles.yellowAccent} />
                    <Text style={styles.title}>Food Detective</Text>
                    <Text style={styles.subtitle}>AI-Powered Nutritional Analysis</Text>
                </View>

                {/* Geometric Yellow Action Cards */}
                <View style={styles.actionsContainer}>
                    {/* Take Photo Button - Angular Yellow Card */}
                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => navigation.navigate('Camera')}
                        activeOpacity={0.9}
                    >
                        <View style={styles.cardContent}>
                            <Ionicons name="camera" size={48} color="#000000" />
                            <View style={styles.cardTextContainer}>
                                <Text style={styles.cardTitle}>Take Photo</Text>
                                <Text style={styles.cardSubtitle}>Capture food instantly</Text>
                            </View>
                        </View>
                        <View style={styles.angularCut} />
                    </TouchableOpacity>

                    {/* Gallery Button - Angular Yellow Card */}
                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => navigation.navigate('Camera', { fromGallery: true })}
                        activeOpacity={0.9}
                    >
                        <View style={styles.cardContent}>
                            <Ionicons name="images" size={48} color="#000000" />
                            <View style={styles.cardTextContainer}>
                                <Text style={styles.cardTitle}>Choose from Gallery</Text>
                                <Text style={styles.cardSubtitle}>Select existing photo</Text>
                            </View>
                        </View>
                        <View style={styles.angularCut} />
                    </TouchableOpacity>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>Powered by Gemini Vision AI</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        flex: 1,
        padding: theme.spacing.lg,
        justifyContent: 'space-between',
    },
    header: {
        marginTop: theme.spacing.xl,
    },
    yellowAccent: {
        width: 60,
        height: 6,
        backgroundColor: theme.colors.primary,
        marginBottom: theme.spacing.lg,
    },
    title: {
        fontSize: 48,
        fontWeight: '800',
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
        letterSpacing: -1,
    },
    subtitle: {
        fontSize: 16,
        color: theme.colors.textSecondary,
        fontWeight: '500',
    },
    actionsContainer: {
        gap: theme.spacing.lg,
    },
    actionCard: {
        backgroundColor: theme.colors.primary,
        borderRadius: 0, // Sharp corners for modern look
        padding: theme.spacing.xl,
        position: 'relative',
        overflow: 'hidden',
        elevation: 8,
        shadowColor: theme.colors.primary,
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.3,
        shadowRadius: 12,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.lg,
    },
    cardTextContainer: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#000000',
        marginBottom: theme.spacing.xs,
    },
    cardSubtitle: {
        fontSize: 14,
        color: 'rgba(0, 0, 0, 0.7)',
        fontWeight: '500',
    },
    angularCut: {
        position: 'absolute',
        right: -20,
        bottom: -20,
        width: 100,
        height: 100,
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        transform: [{ rotate: '45deg' }],
    },
    footer: {
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
    },
    footerText: {
        fontSize: 12,
        color: theme.colors.textSecondary,
        fontWeight: '500',
    },
});
