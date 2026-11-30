import { useState } from "react";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import QuantitySelector from "@/components/QuantitySelector";
import ScreenContainer from "@/components/ScreenContainer";
import { products } from "@/data/products";
import { useTheme } from "@/hooks/use-theme";
import { useCartStore } from "@/stores/cart-store";

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

export default function ProductDetailsScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <ScreenContainer>
        <View style={styles.notFound}>
          <Ionicons
            name="search-outline"
            size={40}
            color={theme.textSecondary}
          />
          <Text style={[styles.notFoundTitle, { color: theme.text }]}>
            Produit introuvable
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            style={[styles.addButton, { backgroundColor: theme.primary }]}
          >
            <Text style={[styles.addButtonText, { color: theme.white }]}>
              Retour
            </Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  const handleAddToCart = () => {
    addItem(product.id, quantity);
    setAdded(true);
  };

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Image
            source={{ uri: product.image }}
            contentFit="cover"
            style={styles.heroImage}
            transition={180}
          />
          <View style={styles.heroHeader}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Retour"
              onPress={() => router.back()}
              style={[
                styles.iconButton,
                { backgroundColor: theme.background },
              ]}
            >
              <Ionicons name="arrow-back" size={20} color={theme.text} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Ouvrir le panier"
              onPress={() => router.push("/(tabs)/cart")}
              style={[
                styles.iconButton,
                { backgroundColor: theme.background },
              ]}
            >
              <Ionicons name="bag-outline" size={20} color={theme.text} />
            </Pressable>
          </View>
          {product.badge ? (
            <View
              style={[
                styles.badge,
                { backgroundColor: theme.secondary },
              ]}
            >
              <Text style={[styles.badgeText, { color: theme.textOnSecondary }]}>
                {product.badge}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.details}>
          <Text style={[styles.category, { color: theme.primary }]}>
            {product.category}
          </Text>
          <Text style={[styles.name, { color: theme.text }]}>
            {product.name}
          </Text>
          <Text style={[styles.description, { color: theme.textSecondary }]}>
            {product.description}
          </Text>

          <View
            style={[
              styles.priceCard,
              { backgroundColor: theme.tabBar, borderColor: theme.border },
            ]}
          >
            <View>
              <Text style={[styles.priceLabel, { color: theme.textSecondary }]}>
                Prix
              </Text>
              <Text style={[styles.price, { color: theme.text }]}>
                {formatPrice(product.price)}
              </Text>
              <Text style={[styles.unit, { color: theme.textSecondary }]}>
                par {product.unit}
              </Text>
            </View>
            <View
              style={[
                styles.quantityWrap,
                { backgroundColor: theme.background },
              ]}
            >
              <Text style={[styles.quantityLabel, { color: theme.textSecondary }]}>
                Quantité
              </Text>
              <QuantitySelector
                quantity={quantity}
                onChange={(nextQuantity) => {
                  setQuantity(Math.max(1, nextQuantity));
                  setAdded(false);
                }}
              />
            </View>
          </View>

          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            À propos du produit
          </Text>
          <Text style={[styles.descriptionBody, { color: theme.textSecondary }]}>
            {product.description}. Découvrez ce produit de notre sélection{" "}
            {product.category.toLowerCase()}, choisi pour vous par ELIKIA.
          </Text>

          {added ? (
            <View
              style={[
                styles.addedMessage,
                { backgroundColor: theme.secondary },
              ]}
            >
              <Ionicons
                name="checkmark-circle-outline"
                size={18}
                color={theme.textOnSecondary}
              />
              <Text
                style={[styles.addedMessageText, { color: theme.textOnSecondary }]}
              >
                Ajouté au panier
              </Text>
            </View>
          ) : null}

          <Pressable
            accessibilityRole="button"
            onPress={handleAddToCart}
            style={[styles.addButton, { backgroundColor: theme.primary }]}
          >
            <Ionicons name="bag-add-outline" size={20} color={theme.white} />
            <Text style={[styles.addButtonText, { color: theme.white }]}>
              Ajouter au panier · {formatPrice(product.price * quantity)}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 28,
  },
  hero: {
    height: 290,
    borderRadius: 24,
    overflow: "hidden",
    position: "relative",
  },
  heroImage: {
    ...StyleSheet.absoluteFill,
  },
  heroHeader: {
    position: "absolute",
    top: 14,
    left: 14,
    right: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    bottom: 14,
    left: 14,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "800",
  },
  details: {
    paddingTop: 20,
  },
  category: {
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  name: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: "900",
    marginTop: 5,
  },
  description: {
    fontSize: 14,
    marginTop: 6,
  },
  priceCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
  },
  priceLabel: {
    fontSize: 11,
  },
  price: {
    fontSize: 20,
    fontWeight: "900",
    marginTop: 3,
  },
  unit: {
    fontSize: 11,
    marginTop: 3,
  },
  quantityWrap: {
    borderRadius: 13,
    padding: 8,
  },
  quantityLabel: {
    fontSize: 10,
    marginBottom: 5,
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
    marginTop: 23,
  },
  descriptionBody: {
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  addedMessage: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderRadius: 12,
    padding: 11,
    marginTop: 18,
  },
  addedMessageText: {
    fontSize: 12,
    fontWeight: "700",
  },
  addButton: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    paddingHorizontal: 14,
    gap: 9,
    marginTop: 18,
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: "800",
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
  },
  notFoundTitle: {
    fontSize: 19,
    fontWeight: "800",
  },
});
