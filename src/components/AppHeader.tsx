import { View, Text, StyleSheet } from 'react-native'
import { useTheme } from '@/hooks/use-theme'
import { Feather, Ionicons } from '@expo/vector-icons'
import { RipplePressable } from '@/components/RipplePressable'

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
    }
})