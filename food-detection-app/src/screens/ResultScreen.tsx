import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { theme } from '../styles/theme';
import { Ionicons } from '@expo/vector-icons';

type ResultScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Result'>;
type ResultScreenRouteProp = RouteProp<RootStackParamList, 'Result'>;

interface Props {
    navigation: ResultScreenNavigationProp;
    route: ResultScreenRouteProp;
}

export default function ResultScreen({ navigation, route }: Props) {
    const { imageUri, result } = route.params;

    const renderNutritionalInfo = () => {
        if (!result.nutritionalInfo) return null;

        const { protein, carbs, fat, fiber, servingSize } = result.nutritionalInfo;

        return (
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Nutritional Information</Text>
                {servingSize && (
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Serving Size:</Text>
                        <Text style={styles.infoValue}>{servingSize}</Text>
                    </View>
                )}
                {protein && (
                    <View style={styles.infoRow}>
                        <Ionicons name="fitness" size={20} color={theme.colors.primary} />
                        <Text style={styles.infoLabel}>Protein:</Text>
                        <Text style={styles.infoValue}>{protein}</Text>
                    </View>
                )}
                {carbs && (
                    <View style={styles.infoRow}>
                        <Ionicons name="leaf" size={20} color={theme.colors.success} />
                        <Text style={styles.infoLabel}>Carbs:</Text>
                        <Text style={styles.infoValue}>{carbs}</Text>
                    </View>
                )}
                {fat && (
                    <View style={styles.infoRow}>
                        <Ionicons name="water" size={20} color={theme.colors.warning} />
                        <Text style={styles.infoLabel}>Fat:</Text>
                        <Text style={styles.infoValue}>{fat}</Text>
                    </View>
                )}
                {fiber && (
                    <View style={styles.infoRow}>
                        <Ionicons name="nutrition" size={20} color={theme.colors.primary} />
                        <Text style={styles.infoLabel}>Fiber:</Text>
                        <Text style={styles.infoValue}>{fiber}</Text>
                    </View>
                )}
            </View>
        );
    };

    const renderIngredients = () => {
        if (!result.ingredients || result.ingredients.length === 0) return null;

        return (
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Main Ingredients</Text>
                <View style={styles.ingredientsContainer}>
                    {result.ingredients.map((ingredient, index) => (
                        <View key={index} style={styles.ingredientChip}>
                            <Text style={styles.ingredientText}>{ingredient}</Text>
                        </View>
                    ))}
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Image */}
                <Image source={{ uri: imageUri }} style={styles.image} />

                {/* Content */}
                <View style={styles.content}>
                    {/* Food Name */}
                    <View style={styles.headerSection}>
                        <Text style={styles.foodName}>{result.foodName}</Text>

                        {/* Cuisine Badge */}
                        {result.cuisine && (
                            <View style={styles.cuisineBadge}>
                                <Ionicons name="globe-outline" size={16} color={theme.colors.primary} />
                                <Text style={styles.cuisineText}>{result.cuisine}</Text>
                            </View>
                        )}

                        {result.confidence && (
                            <View
                                style={[
                                    styles.confidenceBadge,
                                    result.confidence === 'high' && styles.confidenceHigh,
                                    result.confidence === 'medium' && styles.confidenceMedium,
                                    result.confidence === 'low' && styles.confidenceLow,
                                ]}
                            >
                                <Text style={styles.confidenceText}>
                                    {result.confidence.toUpperCase()} CONFIDENCE
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Calories */}
                    {result.calories && (
                        <View style={styles.caloriesCard}>
                            <Ionicons name="flame" size={32} color={theme.colors.secondary} />
                            <View style={styles.caloriesInfo}>
                                <Text style={styles.caloriesLabel}>Estimated Calories</Text>
                                <Text style={styles.caloriesValue}>{result.calories}</Text>
                            </View>
                        </View>
                    )}

                    {/* Description */}
                    {result.description && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Description</Text>
                            <Text style={styles.description}>{result.description}</Text>
                        </View>
                    )}

                    {/* Nutritional Info */}
                    {renderNutritionalInfo()}

                    {/* Ingredients */}
                    {renderIngredients()}
                </View>
            </ScrollView>

            {/* Bottom Button */}
            <View style={styles.bottomContainer}>
                <TouchableOpacity
                    style={styles.analyzeButton}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Ionicons name="scan" size={24} color="#FFFFFF" />
                    <Text style={styles.analyzeButtonText}>Analyze Another</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    scrollView: {
        flex: 1,
    },
    image: {
        width: '100%',
        height: 300,
        backgroundColor: theme.colors.surface,
    },
    content: {
        padding: theme.spacing.lg,
    },
    headerSection: {
        marginBottom: theme.spacing.lg,
    },
    foodName: {
        fontSize: 36,
        fontWeight: '800',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
        letterSpacing: -1,
    },
    cuisineBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: theme.colors.primary,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        borderRadius: 0,
        marginBottom: theme.spacing.md,
        gap: theme.spacing.xs,
    },
    cuisineText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#000000',
    },
    confidenceBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.borderRadius.sm,
    },
    confidenceHigh: {
        backgroundColor: 'rgba(76, 175, 80, 0.2)',
    },
    confidenceMedium: {
        backgroundColor: 'rgba(255, 193, 7, 0.2)',
    },
    confidenceLow: {
        backgroundColor: 'rgba(255, 82, 82, 0.2)',
    },
    confidenceText: {
        fontSize: 12,
        fontWeight: '600',
        color: theme.colors.text,
    },
    caloriesCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.lg,
        borderRadius: 0,
        marginBottom: theme.spacing.lg,
    },
    caloriesInfo: {
        marginLeft: theme.spacing.md,
    },
    caloriesLabel: {
        fontSize: 14,
        color: 'rgba(0, 0, 0, 0.7)',
        fontWeight: '600',
    },
    caloriesValue: {
        fontSize: 32,
        fontWeight: '800',
        color: '#000000',
    },
    section: {
        marginBottom: theme.spacing.lg,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    description: {
        fontSize: 16,
        color: theme.colors.textSecondary,
        lineHeight: 24,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
        gap: theme.spacing.sm,
    },
    infoLabel: {
        fontSize: 16,
        color: theme.colors.textSecondary,
        flex: 1,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.text,
    },
    ingredientsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,
    },
    ingredientChip: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        borderRadius: 0,
        borderWidth: 0,
    },
    ingredientText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#000000',
    },
    bottomContainer: {
        padding: theme.spacing.lg,
        backgroundColor: theme.colors.background,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    analyzeButton: {
        backgroundColor: theme.colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: theme.spacing.md,
        borderRadius: 0, // Sharp corners for modern look
        gap: theme.spacing.sm,
    },
    analyzeButtonText: {
        fontSize: 20,
        fontWeight: '800',
        color: '#000000',
    },
});
