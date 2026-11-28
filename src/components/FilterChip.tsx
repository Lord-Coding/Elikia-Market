import { useTheme } from '@/hooks/use-theme';
import { StyleSheet, Text } from 'react-native'
import { RipplePressable } from '@/components/RipplePressable'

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
        <RipplePressable
            accessibilityRole="button"
            onPress={onPress}
            style={[styles.chip, {backgroundColor: theme.inactive}, selected && {backgroundColor: theme.primary}]}
        >
            <Text style={[styles.label, {color: theme.text}, selected && {color: theme.white}]}>{label}</Text>
        </RipplePressable>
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