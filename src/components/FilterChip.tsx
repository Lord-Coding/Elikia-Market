import { useTheme } from '@/hooks/use-theme';
import { StyleSheet, Text, Pressable } from 'react-native'

export default function FilterChip(
    {label, selected = false, onPress} :
    {
        label: string;
        selected?: boolean;
        onPress?: () => void;
    }
) {
    const theme = useTheme()
    
    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            style={[styles.chip, {backgroundColor: '#d7d7d7dd'}, selected && {backgroundColor: theme.primary}]}
        >
            <Text style={[styles.label, {color: theme.text}, selected && {color: theme.white}]}>{label}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    chip: {
        height: 34,
        borderRadius: 99,
        paddingHorizontal: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        fontSize: 12,
        fontWeight: '600'
    }
})