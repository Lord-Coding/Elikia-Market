import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/hooks/use-theme";
import { RipplePressable } from "@/components/RipplePressable";
export default function QuantitySelector({
  quantity,
  onChange,
}: {
  quantity: number;
  onChange: (next: number) => void;
}) {
    const theme = useTheme()

    return (
        <View style={styles.row}>
        <RipplePressable
            accessibilityRole="button"
            accessibilityLabel="Diminuer la quantité"
            style={[styles.button, {backgroundColor: theme.secondary}]}
            onPress={() => onChange(Math.max(0, quantity - 1))}
        >
            <Ionicons name="remove" size={16} color={theme.primary} />
        </RipplePressable>
        <Text style={[styles.qty, {color: theme.text}]}>{quantity}</Text>
        <RipplePressable
            accessibilityRole="button"
            accessibilityLabel="Augmenter la quantité"
            style={[styles.button, {backgroundColor: theme.secondary}]}
            onPress={() => onChange(quantity + 1)}
        >
            <Ionicons name="add" size={16} color={theme.primary} />
        </RipplePressable>
        </View>
    );
}
const styles = StyleSheet.create({
    row: { flexDirection: "row", alignItems: "center", gap: 8 },
    button: {
        width: 28,
        height: 28,
        borderRadius: 9,
        alignItems: "center",
        justifyContent: "center",
    },
    qty: { 
        fontSize: 13, 
        fontWeight: "700"   
    },
});
