import { useMemo } from "react";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import AppHeader from "@/components/AppHeader";
import ProductCard from "@/components/ProductCard";
import ScreenContainer from "@/components/ScreenContainer";
import { products } from "@/data/products";
import { useTheme } from "@/hooks/use-theme";
import { useCartStore } from "@/stores/cart-store";
import { useFavoritesStore } from "@/stores/favorites-store";

export default function FavoritesScreen() {
  const theme = useTheme();
  const favoriteIds = useFavoritesStore((state) => state.productIds);
  const addItem = useCartStore((state) => state.addItem);
  const favoriteProducts = useMemo(
    () => products.filter((product) => favoriteIds.includes(product.id)),
    [favoriteIds],
  );

  return (
    <ScreenContainer>
      <ScrollView
        style={[styles.page, { backgroundColor: theme.background }]}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppHeader onNotificationsPress={() => router.push("/notifications")} />
        <View style={styles.heading}>
          <Text style={[styles.title, { color: theme.text }]}>Mes favoris</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Retrouvez les produits que vous aimez.
          </Text>
        </View>

        {favoriteProducts.length > 0 ? (
          <View style={styles.grid}>
            {favoriteProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={(item) => addItem(item.id)}
                onProductPress={(item) =>
                  router.push({
                    pathname: "/product/[id]",
                    params: { id: item.id },
                  })
                }
              />
            ))}
          </View>
        ) : (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: theme.tabBar, borderColor: theme.border },
            ]}
          >
            <View
              style={[
                styles.emptyIcon,
                { backgroundColor: theme.secondary },
              ]}
            >
              <Ionicons name="heart-outline" size={28} color={theme.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>
              Pas encore de favoris
            </Text>
            <Text style={[styles.emptyDescription, { color: theme.textSecondary }]}>
              Touchez le cœur d’un produit pour le retrouver ici.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/(tabs)/rays")}
              style={[styles.browseButton, { backgroundColor: theme.primary }]}
            >
              <Text style={[styles.browseButtonText, { color: theme.white }]}>
                Découvrir les produits
              </Text>
              <Ionicons name="arrow-forward" size={17} color={theme.white} />
            </Pressable>
          </View>
        )}
        <View style={styles.bottomSpace} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  content: {
    paddingBottom: 20,
  },
  heading: {
    marginTop: 10,
    marginBottom: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
  },
  subtitle: {
    fontSize: 12,
    marginTop: 5,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  emptyCard: {
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 22,
    padding: 22,
    marginTop: 8,
  },
  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "900",
    marginTop: 14,
  },
  emptyDescription: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 6,
  },
  browseButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 13,
    paddingHorizontal: 16,
    minHeight: 44,
    marginTop: 18,
  },
  browseButtonText: {
    fontSize: 12,
    fontWeight: "800",
  },
  bottomSpace: {
    height: 100,
  },
});
