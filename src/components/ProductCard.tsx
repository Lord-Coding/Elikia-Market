import { Product } from '@/constants/product'
import { View, Text, StyleSheet, Pressable } from 'react-native'
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/use-theme';
import { Ionicons } from '@expo/vector-icons';
import { RipplePressable } from '@/components/RipplePressable';
import { useFavoritesStore } from '@/stores/favorites-store';

export default function ProductCard(
    { product, onAdd, onProductPress} : {
        product: Product; 
        onAdd?: (product: Product) => void; 
        onProductPress?: (product: Product) => void;
    }
) {
    const theme = useTheme()
    const isFavorite = useFavoritesStore(state => state.productIds.includes(product.id))
    const toggleFavorite = useFavoritesStore(state => state.toggleFavorite)
    
    return (
        <View style={styles.card}>
            <View style={styles.imageWrap}>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Voir le détail de ${product.name}`}
                    onPress={() => onProductPress?.(product)}
                    style={styles.imageButton}
                >
                    <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" />
                </Pressable>
                {product.badge ? <Text style={[styles.badge, {backgroundColor: theme.primary}]}>{product.badge}</Text> : null}
                <RipplePressable
                    accessibilityRole="button"
                    accessibilityLabel={`${isFavorite ? 'Retirer' : 'Ajouter'} ${product.name} ${isFavorite ? 'des' : 'aux'} favoris`}
                    accessibilityState={{ selected: isFavorite }}
                    onPress={() => toggleFavorite(product.id)}
                    style={styles.favorite}
                >
                    <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={18} color={theme.primary} />
                </RipplePressable>
            </View>

            <View style={styles.content}>
                <Text style={[styles.name, {color: theme.text}]} numberOfLines={1}>{product.name}</Text>
                <Text style={[styles.description, {color: theme.textSecondary}]} numberOfLines={1}>{product.description}</Text>
                <Text style={[styles.price, {color: theme.primary}]}>
                    {product.price.toLocaleString('fr-FR')} FCFA
                    <Text style={[styles.unit, {color: theme.textSecondary}]}>/ {product.unit}</Text>
                </Text>
                <RipplePressable
                    accessibilityRole="button"
                    onPress={() => onAdd?.(product)}
                    style={[styles.addButton, {backgroundColor: theme.primary}]}
                >
                    <Ionicons name="add" size={18} color={theme.white} />
                    <Text style={styles.addText}>Ajouter</Text>
                </RipplePressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        width: '48%',
        borderRadius: 16,
        backgroundColor: '#fff',
        overflow: 'hidden',
        marginBottom: 12
    },
    imageWrap: {
        height: 124,
        position: 'relative'
    },
    imageButton: {
        width: '100%',
        height: '100%',
    },
    image: {
        width: '100%',
        height: '100%',
        backgroundColor: '#f1eee9'
    },
    badge: { 
        position: 'absolute', 
        left: 8, 
        top: 8, 
        color: '#fff', 
        overflow: 'hidden', 
        borderRadius: 7, 
        paddingHorizontal: 8, 
        paddingVertical: 4, 
        fontSize: 10, 
        fontWeight: '700' 
    },
    favorite: { 
        position: 'absolute', 
        top: 8, right: 8, 
        backgroundColor: '#fff', 
        width: 30, 
        height: 30, 
        borderRadius: 15, 
        alignItems: 'center', 
        justifyContent: 'center' 
    }, 
    content: { 
        padding: 10 
    }, 
    name: { 
        fontSize: 13, 
        fontWeight: '800', 
    }, 
    description: { 
        fontSize: 10, 
        marginTop: 3 
    }, 
    price: { 
        fontSize: 13, 
        fontWeight: '900', 
        marginTop: 8 
    }, 
    unit: { 
        fontSize: 9, 
        fontWeight: '500' 
    }, 
    addButton: { 
        marginTop: 8,  
        borderRadius: 9, 
        paddingVertical: 8, 
        flexDirection: 'row', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: 4 
    }, 
    addText: { 
        color: '#fff', 
        fontWeight: '700', 
        fontSize: 11 
    }
})