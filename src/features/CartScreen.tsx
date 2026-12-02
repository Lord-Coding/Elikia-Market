import { useState } from "react";
import * as Burnt from "burnt";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import CheckoutModal from "@/components/CheckoutModal";
import ScreenContainer from "@/components/ScreenContainer";
import QuantitySelector from "@/components/QuantitySelector";
import { products } from "@/data/products";
import { useTheme } from "@/hooks/use-theme";
import { useCartStore } from "@/stores/cart-store";

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

export default function CartScreen() {
  const theme = useTheme();
  const cart = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const [unselectedIds, setUnselectedIds] = useState<string[]>([]);
  const [checkoutVisible, setCheckoutVisible] = useState(false);

  const items = cart
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.prodId)!,
    }))
    .filter((item) => !!item.product);

  const allSelected =
    items.length > 0 &&
    items.every((item) => !unselectedIds.includes(item.product.id));
  const selectedCount = items.filter((item) =>
    !unselectedIds.includes(item.product.id),
  ).length;
  const subtotal = items.reduce(
    (sum, item) =>
      !unselectedIds.includes(item.product.id)
        ? sum + item.product.price * item.quantity
        : sum,
    0,
  );

  const toggleItem = (id: string) =>
    setUnselectedIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((currentId) => currentId !== id)
        : [...currentIds, id],
    );

  const toggleAll = () =>
    setUnselectedIds(
      allSelected ? items.map((item) => item.product.id) : [],
    );

  const updateCartQuantity = (id: string, quantity: number) => {
    updateQuantity(id, quantity);
    if (quantity === 0) {
      setUnselectedIds((currentIds) =>
        currentIds.filter((currentId) => currentId !== id),
      );
    }
  };

  const openCheckout = () => {
    if (selectedCount === 0) {
      Burnt.toast({
        title: "Sélectionne un article",
        message: "Choisis au moins un produit avant de continuer.",
        preset: "error",
        haptic: "error",
      });
      return;
    }

    setCheckoutVisible(true);
  };

  return (
    <ScreenContainer>
      <ScrollView
        style={[styles.page, { backgroundColor: theme.background }]}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heading}>
          <Text style={[styles.title, { color: theme.text }]}>Mon panier</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            {items.length} {items.length === 1 ? "article" : "articles"}
          </Text>
        </View>

        <View
          style={[
            styles.deliveryCard,
            { backgroundColor: theme.tabBar, borderColor: theme.border },
          ]}
        >
          <View
            style={[
              styles.deliveryIcon,
              { backgroundColor: theme.background },
            ]}
          >
            <Ionicons name="location-outline" size={20} color={theme.primary} />
          </View>
          <View style={styles.deliveryText}>
            <Text style={[styles.deliveryTitle, { color: theme.text }]}>
              Adresse de livraison
            </Text>
            <Text style={[styles.deliverySubtitle, { color: theme.textSecondary }]}>
              À renseigner lors de la commande
            </Text>
          </View>
        </View>

        {items.length === 0 ? (
          <View
            style={[
              styles.empty,
              { backgroundColor: theme.tabBar, borderColor: theme.border },
            ]}
          >
            <Ionicons
              name="basket-outline"
              size={38}
              color={theme.textSecondary}
            />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Votre panier est vide.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.sectionHeading}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Vos articles
              </Text>
              <Text style={[styles.sectionCount, { color: theme.textSecondary }]}>
                {items.length}
              </Text>
            </View>

            <View
              style={[
                styles.cartCard,
                { backgroundColor: theme.tabBar, borderColor: theme.border },
              ]}
            >
              <Pressable
                accessibilityRole="checkbox"
                accessibilityLabel="Tout sélectionner"
                accessibilityState={{ checked: allSelected }}
                onPress={toggleAll}
                style={styles.selectAll}
              >
                <View
                  style={[
                    styles.checkbox,
                    {
                      backgroundColor: allSelected
                        ? theme.primary
                        : "transparent",
                      borderColor: allSelected ? theme.primary : theme.text,
                    },
                  ]}
                >
                  {allSelected ? (
                    <Ionicons name="checkmark" size={14} color={theme.white} />
                  ) : null}
                </View>
                <Text style={[styles.selectAllText, { color: theme.text }]}>
                  Tout sélectionner
                </Text>
              </Pressable>
              <View
                style={[
                  styles.selectSeparator,
                  { backgroundColor: theme.border },
                ]}
              />

              {items.map(({ product, quantity }, index) => {
                const isSelected = !unselectedIds.includes(product.id);

                return (
                  <View key={product.id}>
                    <View style={styles.itemRow}>
                      <Pressable
                        accessibilityRole="checkbox"
                        accessibilityLabel={`Sélectionner ${product.name}`}
                        accessibilityState={{ checked: isSelected }}
                        onPress={() => toggleItem(product.id)}
                        style={styles.itemCheckbox}
                      >
                        <View
                          style={[
                            styles.checkbox,
                            {
                              backgroundColor: isSelected
                                ? theme.primary
                                : "transparent",
                              borderColor: isSelected
                                ? theme.primary
                                : theme.text,
                            },
                          ]}
                        >
                          {isSelected ? (
                            <Ionicons
                              name="checkmark"
                              size={14}
                              color={theme.white}
                            />
                          ) : null}
                        </View>
                      </Pressable>
                      <Image
                        source={{ uri: product.image }}
                        contentFit="cover"
                        style={[
                          styles.image,
                          { backgroundColor: theme.background },
                        ]}
                      />
                      <View style={styles.itemInfo}>
                        <Text
                          style={[styles.itemName, { color: theme.text }]}
                          numberOfLines={2}
                        >
                          {product.name}
                        </Text>
                        <Text
                          style={[styles.unit, { color: theme.textSecondary }]}
                          numberOfLines={1}
                        >
                          {product.unit}
                        </Text>
                        <Text style={[styles.price, { color: theme.text }]}>
                          {formatPrice(product.price * quantity)}
                        </Text>
                      </View>
                      <QuantitySelector
                        quantity={quantity}
                        onChange={(nextQuantity) =>
                          updateCartQuantity(product.id, nextQuantity)
                        }
                      />
                    </View>
                    {index < items.length - 1 ? (
                      <View
                        style={[
                          styles.separator,
                          { backgroundColor: theme.border },
                        ]}
                      />
                    ) : null}
                  </View>
                );
              })}
            </View>

            <View
              style={[
                styles.summary,
                { backgroundColor: theme.tabBar, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.summaryTitle, { color: theme.text }]}>
                Résumé de la commande
              </Text>
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>
                  Sous-total
                </Text>
                <Text style={[styles.summaryValue, { color: theme.text }]}>
                  {formatPrice(subtotal)}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>
                  Livraison
                </Text>
                <Text style={[styles.summaryValue, { color: theme.text }]}>
                  Calculée ensuite
                </Text>
              </View>
            </View>

            <View style={styles.checkoutRow}>
              <View style={styles.total}>
                <Text style={[styles.totalLabel, { color: theme.textSecondary }]}>
                  Total estimé
                </Text>
                <Text style={[styles.totalValue, { color: theme.text }]}>
                  {formatPrice(subtotal)}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: selectedCount === 0 }}
                onPress={openCheckout}
                style={[
                  styles.checkout,
                  {
                    backgroundColor:
                      selectedCount > 0 ? theme.primary : theme.border,
                  },
                ]}
              >
                <Text style={[styles.checkoutText, { color: theme.white }]}>
                  Continuer
                </Text>
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color={theme.white}
                />
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
      <CheckoutModal
        visible={checkoutVisible}
        subtotal={subtotal}
        onClose={() => setCheckoutVisible(false)}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: {
    paddingTop: 8,
    paddingBottom: 140,
  },
  heading: {
    alignItems: "center",
    marginBottom: 18,
  },
  title: {
    fontSize: 25,
    fontWeight: "900",
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  deliveryCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 22,
  },
  deliveryIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  deliveryText: {
    flex: 1,
  },
  deliveryTitle: {
    fontSize: 13,
    fontWeight: "800",
  },
  deliverySubtitle: {
    fontSize: 11,
    marginTop: 4,
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
  },
  sectionCount: {
    fontSize: 12,
    marginLeft: 8,
  },
  cartCard: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 12,
    marginBottom: 14,
  },
  selectAll: {
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
  },
  selectSeparator: {
    height: StyleSheet.hairlineWidth,
  },
  checkbox: {
    width: 19,
    height: 19,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  selectAllText: {
    fontSize: 12,
    fontWeight: "700",
    marginLeft: 9,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  itemCheckbox: {
    paddingRight: 9,
    paddingVertical: 8,
  },
  image: {
    width: 58,
    height: 58,
    borderRadius: 13,
  },
  itemInfo: {
    flex: 1,
    minWidth: 0,
    marginHorizontal: 9,
  },
  itemName: {
    fontSize: 12,
    fontWeight: "800",
  },
  unit: {
    fontSize: 12,
    marginTop: 3,
  },
  price: {
    fontSize: 12,
    fontWeight: "800",
    marginTop: 5,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 28,
  },
  summary: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  summaryLabel: {
    fontSize: 12,
  },
  summaryValue: {
    fontSize: 12,
    fontWeight: "700",
  },
  checkoutRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  total: {
    flex: 1,
  },
  totalLabel: {
    fontSize: 12,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: "900",
    marginTop: 3,
  },
  checkout: {
    minHeight: 48,
    flex: 1.15,
    borderRadius: 14,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  checkoutText: {
    fontSize: 14,
    fontWeight: "800",
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
    borderRadius: 20,
    borderWidth: 1,
    gap: 10,
  },
  emptyText: {
    fontSize: 14,
    fontWeight: "700",
  },
});
