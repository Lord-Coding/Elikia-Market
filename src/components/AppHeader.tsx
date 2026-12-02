import { View, Text, StyleSheet } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import { Feather, Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { RipplePressable } from '@/components/RipplePressable'
import { useCartStore } from '@/stores/cart-store'

interface AppHeaderProps {
    searchVisible?: boolean;
    onSearchPress?: () => void;
    onNotificationsPress?: () => void;
}

export default function AppHeader({
    searchVisible = false,
    onSearchPress,
    onNotificationsPress,
}: AppHeaderProps) {
    const theme = useTheme()
    const cartCount = useCartStore(state =>
        state.items.reduce((count, item) => count + item.quantity, 0)
    )

    return (
        <View style={styles.container}>
            <View style={styles.brandRow}>
                <View style={[styles.logo, {backgroundColor: theme.primary}]}>
                    <Ionicons name="leaf" size={20} color={theme.text} />
                </View>
                <View>
                    <Text style={[styles.brand, {color: theme.primary}]}>ELIKIA</Text>
                    <Text style={[styles.subtitle, {color: theme.textSecondary}]}>Le goût de chez nous</Text>
                </View>
            </View>
            <View style={styles.actions}>
                <RipplePressable
                    accessibilityRole="button"
                    accessibilityLabel={searchVisible ? "Fermer la recherche" : "Ouvrir la recherche"}
                    onPress={onSearchPress}
                    style={styles.actionButton}
                >
                    <Feather
                        name={searchVisible ? "x" : "search"}
                        color={theme.text}
                        size={22}
                    />
                </RipplePressable>
                <RipplePressable
                    accessibilityRole="button"
                    accessibilityLabel="Notifications"
                    onPress={onNotificationsPress}
                    style={styles.actionButton}
                >
                    <Feather name='bell' color={theme.text} size={24} />
                </RipplePressable>
                <RipplePressable
                    accessibilityRole="button"
                    accessibilityLabel={`Ouvrir le panier, ${cartCount} ${cartCount === 1 ? 'article' : 'articles'}`}
                    onPress={() => router.push('/cart')}
                    style={styles.actionButton}
                >
                    <Feather name="shopping-bag" color={theme.text} size={22} />
                    {cartCount > 0 && (
                        <View style={[styles.cartBadge, {backgroundColor: theme.primary, borderColor: theme.background}]}>
                            <Text style={[styles.cartBadgeText, {color: theme.white}]}>
                                {cartCount > 99 ? '99+' : cartCount}
                            </Text>
                        </View>
                    )}
                </RipplePressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingTop: 8,
        paddingBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    brandRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 9
    },
    logo: {
        width: 38,
        height: 38,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center'
    },
    brand: {
        fontSize: 17,
        fontWeight: '900',
        letterSpacing: 1
    },
    subtitle: {
        fontSize: 12
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    },
    actionButton: {
        padding: 8,
        borderRadius: 24
    },
    cartBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        minWidth: 17,
        height: 17,
        paddingHorizontal: 3,
        borderRadius: 9,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
    },
    cartBadgeText: {
        fontSize: 9,
        fontWeight: '800',
    }
})