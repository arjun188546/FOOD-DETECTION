export interface FoodDetectionResult {
    foodName: string;
    cuisine?: string;
    confidence?: string;
    calories?: string;
    nutritionalInfo?: NutritionalInfo;
    ingredients?: string[];
    description?: string;
}

export interface NutritionalInfo {
    protein?: string;
    carbs?: string;
    fat?: string;
    fiber?: string;
    servingSize?: string;
}

export type RootStackParamList = {
    Home: undefined;
    Camera: {
        fromGallery?: boolean;
    } | undefined;
    Result: {
        imageUri: string;
        result: FoodDetectionResult;
    };
};
