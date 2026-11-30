import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useMemo, useState } from "react";
import { products } from "@/data/products";
import AppHeader from "@/components/AppHeader";
import FilterChip from "@/components/FilterChip";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import SearchBar from "@/components/SearchBar";
import ScreenContainer from "@/components/ScreenContainer";
import { useTheme } from "@/hooks/use-theme";
import { router } from "expo-router";
import { useCartStore } from "@/stores/cart-store";

const filters = ["Tout", "Épices", "Thés", "Légumes"];

export default function RaysScreen() {
  const theme = useTheme();
  const addItem = useCartStore((state) => state.addItem);

  const [selected, setSelected] = useState("Tout");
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

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (selected === "Tout" || p.category === selected) &&
          p.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [selected, search],
  );

  return (
    <ScreenContainer backgroundColor={theme.background}>
      <ScrollView
        style={styles.page}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <AppHeader
          searchVisible={searchVisible}
          onSearchPress={toggleSearch}
          onNotificationsPress={() => router.push("/notifications")}
        />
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
          <Text style={[styles.title, {color: theme.primary}]}>Explorez nos rayons</Text>
          <Text style={[styles.subtitle, {color: theme.textSecondary}]}>
            Des saveurs et produits choisis pour vous.
          </Text>
        </View>
        <View style={styles.filters}>
          {filters.map((f) => (
            <FilterChip
              key={f}
              label={f}
              selected={selected === f}
              onPress={() => setSelected(f)}
            />
          ))}
        </View>
        <View style={styles.products}>
          <SectionTitle title={`${filtered.length} produits`} />
          <View style={styles.grid}>
            {filtered.map((product) => (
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
        </View>

        <View style={{ height: 120 }}/>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  search: {
    marginBottom: 8,
  },
  heading: {
    marginTop: 12,
    marginBottom: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    marginTop: 5,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 5,
  },
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    paddingBottom: 4,
  },
  products: {
    marginTop: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
