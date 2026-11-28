import ScreenContainer from "@/components/ScreenContainer";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { Image } from "expo-image";
import { useTheme } from "@/hooks/use-theme";
import { useState } from "react";
import { products } from "@/data/products";
import AppHeader from "@/components/AppHeader";
import SearchBar from "@/components/SearchBar";
import { Ionicons } from "@expo/vector-icons";
import SectionTitle from "@/components/SectionTitle";
import QuantitySelector from "@/components/QuantitySelector";

const initialCart = [
  { prodId: "p1", quantity: 2 },
  { prodId: "p3", quantity: 1 },
  { prodId: "p2", quantity: 1 },
];

export default function CartScreen() {
  const theme = useTheme();
  const [cart, setCart] = useState(initialCart);
  const [search, setSearch] = useState("");
  const [searchVisible, setSearchVisible] = useState(false);

  const toggleSearch = () => {
    if (searchVisible) {
      setSearch("");
    }

    setSearchVisible(!searchVisible);
  };

  const closeSearch = () => {
    setSearch("");
    setSearchVisible(false);
  };

  const items = cart
    .map((item) => ({
      ...item,
      product: products.find((p) => p.id === item.prodId)!,
    }))
    .filter((item) => !!item.product);

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const updateQty = (id: string, qty: number) =>
    setCart((old) =>
      qty === 0
        ? old.filter((i) => i.prodId !== id)
        : old.map((i) =>
            i.prodId === id
              ? {
                  ...i,
                  quantity: qty,
                }
              : i,
          ),
    );

  return (
    <ScreenContainer>
      <ScrollView style={[styles.page, {backgroundColor: theme.background}]} showsVerticalScrollIndicator={false}>
        <AppHeader searchVisible={searchVisible} onSearchPress={toggleSearch} />
        {searchVisible && (
          <View style={styles.search}>
            <SearchBar
              value={search}
              onChangeText={setSearch}
              onClose={closeSearch}
              placeholder="Chercher dans nos rayons..."
            />
          </View>
        )}
        <View style={styles.heading}>
          <Text style={[styles.title, { color: theme.text }]}>Mon Panier</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            {items.length} articles dans votre panier
          </Text>
        </View>

        <View style={styles.content}>
          <SectionTitle title="Vos articles" />
          {items.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons
                name="basket-outline"
                size={40}
                color={theme.textSecondary}
              />
              <Text style={{color: theme.textSecondary}}>Votre panier est vide.</Text>
            </View>
          ) : (
            items.map(({ product, quantity }) => (
              <View style={[styles.item, {borderColor: theme.border, backgroundColor: theme.white}]} key={product.id}>
                <Image source={{ uri: product.image }} style={[styles.image, {backgroundColor: theme.white}]} />
                <View style={styles.itemInfo}>
                  <Text style={[styles.itemName, {color: theme.text}]}>{product.name}</Text>
                  <Text style={[styles.unit, {color: theme.textSecondary}]}>{product.unit}</Text>
                  <Text style={[styles.price, {color: theme.textOnSecondary}]}>
                    {(product.price * quantity).toLocaleString("fr-FR")} FCFA
                  </Text>
                  <QuantitySelector
                    quantity={quantity}
                    onChange={qty => updateQty(product.id, qty)}
                  />
                </View>

                <Pressable
                  style={styles.remove}
                  onPress={() => updateQty(product.id, 0)}
                >
                  <Ionicons
                    name="trash-outline"
                    size={18}
                    color={theme.danger}
                  />
                </Pressable>
              </View>
            ))
          )}
          <View style={[styles.summary, {borderColor: theme.border}]}>
            <Text style={[styles.summaryTitle, {color: theme.text}]}>Résumé de la commande</Text>
            <View style={styles.line}>
              <Text style={[styles.label, {color: theme.textSecondary}]}>Sous-total</Text>
              <Text style={[styles.value, {color: theme.text}]}>
                {total.toLocaleString("fr-FR")} FCFA
              </Text>
            </View>
            <View style={styles.line}>
              <Text style={styles.label}>Livraison</Text>
              <Text style={styles.value}>Calculée ensuite</Text>
            </View>
            <View style={[styles.separator, {borderColor: theme.border}]}>
              <View style={styles.line}>
                <Text style={[styles.totalLabel, {color: theme.text}]}>Total Estimé</Text>
                <Text style={[styles.totalValue, {color: theme.textOnSecondary}]}>
                  {total.toLocaleString("fr-FR")} FCFA
                </Text>
              </View>
            </View>
            <Pressable style={[styles.checkout, {backgroundColor: theme.primary}]}>
              <Text style={[styles.checkoutText, {color: theme.white}]}>Continuer la commande</Text>
              <Ionicons name="arrow-forward" size={18} color={theme.white} />
            </Pressable>
          </View>
        </View>
        <View style={{ height: 120 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  search: {
    marginBottom: 8,
  },
  heading: { paddingHorizontal: 18, marginTop: 8, marginBottom: 20 },
  title: { fontSize: 25, fontWeight: "900" },
  subtitle: { fontSize: 12, marginTop: 4 },
  content: { paddingHorizontal: 18 },
  item: {
    flexDirection: "row",
    borderRadius: 16,
    padding: 11,
    borderWidth: 1,
    marginBottom: 12,
  },
  image: { width: 90, height: 105, borderRadius: 12, },
  itemInfo: { flex: 1, marginLeft: 12 },
  itemName: { fontWeight: "800", fontSize: 13 },
  unit: { fontSize: 10, marginTop: 3 },
  price: {
    fontWeight: "900",
    fontSize: 13,
    marginTop: 6,
    marginBottom: 8,
  },
  remove: { padding: 4 },
  summary: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    marginTop: 10,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 12,
  },
  line: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  label: { fontSize: 12 },
  value: { fontSize: 12, fontWeight: "700" },
  separator: {
    borderTopWidth: 1,
    marginVertical: 5,
  },
  totalLabel: { fontWeight: "900", fontSize: 14 },
  totalValue: { fontWeight: "900", fontSize: 15 },
  checkout: {
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
  },
  checkoutText: { fontWeight: "800", fontSize: 13 },
  empty: { padding: 30, alignItems: "center", gap: 10 },
  emptyText: { fontSize: 14, fontWeight: "700" }
})
