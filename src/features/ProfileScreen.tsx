import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";
import ScreenContainer from "@/components/ScreenContainer";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";

const options = [
  {
    icon: "receipt-outline",
    title: "Mes commandes",
    subtitle: "Historique et suivi",
  },
  {
    icon: "location-outline",
    title: "Mes adresses",
    subtitle: "Adresses de livraison enregistrées",
  },
  {
    icon: "heart-outline",
    title: "Mes favoris",
    subtitle: "Produits sauvegardés",
  },
  {
    icon: "help-circle-outline",
    title: "Aide & support",
    subtitle: "Contactez notre équipe",
  },
  {
    icon: "settings-outline",
    title: "Paramètres",
    subtitle: "Préférences de l’application",
  },
] as const;

export default function ProfileScreen() {
  const theme = useTheme();

  return (
    <ScreenContainer>
      <ScrollView style={[styles.page, {backgroundColor: theme.background}]} showsVerticalScrollIndicator={false}>
        <View style={styles.heading}>
          <Text style={[styles.title, { color: theme.text }]}>Mon profil</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Gérez votre compte ELIKIA
          </Text>
        </View>
        <Link href="/(auth)/welcome" asChild>
          <Pressable
            accessibilityRole="button"
            style={StyleSheet.flatten([
              styles.profileCard,
              { borderColor: theme.border },
            ])}
          >
            <View style={[styles.avatar, {backgroundColor: theme.secondary}]}>
              <Ionicons name="person" size={28} color={theme.primary} />
            </View>
            <View style={styles.profileText}>
              <Text style={[styles.name, {color: theme.text}]}>Bienvenue chez ELIKIA</Text>
              <Text style={[styles.profileHint, {color: theme.textSecondary}]}>
                Connectez-vous pour profiter de votre espace.
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={theme.textSecondary}
            />
          </Pressable>
        </Link>
        <View style={styles.authButtons}>
          <Link href="/(auth)/login" asChild>
            <Pressable
              accessibilityRole="button"
              style={StyleSheet.flatten([
                styles.login,
                { backgroundColor: theme.primary },
              ])}
            >
              <Text style={[styles.loginText, { color: theme.white }]}>
                Se connecter
              </Text>
            </Pressable>
          </Link>
          <Link href="/(auth)/register" asChild>
            <Pressable
              accessibilityRole="button"
              style={StyleSheet.flatten([
                styles.register,
                { borderColor: theme.primary },
              ])}
            >
              <Text style={[styles.registerText, {color: theme.primary}]}>
                Créer un compte
              </Text>
            </Pressable>
          </Link>
        </View>
        <View style={styles.pointsCard}>
          <View style={styles.pointsIcon}>
            <Ionicons
              name="gift-outline"
              size={23}
              color={theme.textOnSecondary}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.pointsTitle, { color: theme.textOnSecondary }]}>
              Programme fidélité
            </Text>
            <Text
              style={[styles.pointsSubtitle, { color: theme.textSecondary }]}
            >
              Cumulez des avantages à chaque commande.
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={17}
            color={theme.textOnSecondary}
          />
        </View>
        <View style={[styles.options, {borderColor: theme.border}]}>
          {options.map((option) => (
            <Pressable key={option.title} style={styles.option}>
              <View style={[styles.optionIcon, {backgroundColor: theme.secondary}]}>
                <Ionicons
                  name={option.icon}
                  size={19}
                  color={theme.textOnSecondary}
                />
              </View>
              <View style={styles.optionText}>
                <Text style={[styles.optionTitle, { color: theme.text }]}>
                  {option.title}
                </Text>
                <Text
                  style={[
                    styles.optionSubtitle,
                    { color: theme.textSecondary },
                  ]}
                >
                  {option.subtitle}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={17}
                color={theme.textSecondary}
              />
            </Pressable>
          ))}
        </View>
        <Text style={[styles.footer, {color: theme.textSecondary}]}>ELIKIA · Le goût de chez nous</Text>
        <View style={{ height: 120 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  heading: { marginTop: 10, marginBottom: 16 },
  title: { fontSize: 25, fontWeight: "900" },
  subtitle: { fontSize: 12, marginTop: 4 },
  profileCard: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderRadius: 17,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  profileText: { flex: 1 },
  name: { fontSize: 14, fontWeight: "900" },
  profileHint: { fontSize: 10, marginTop: 4 },
  authButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  login: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  loginText: { color: "#fff", fontWeight: "800", fontSize: 12 },
  register: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    alignItems: "center",
  },
  registerText: { fontWeight: "800", fontSize: 12 },
  pointsCard: {
    marginTop: 18,
    borderRadius: 16,
    backgroundColor: "#FFF0DB",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  pointsIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#FFE2B5",
    alignItems: "center",
    justifyContent: "center",
  },
  pointsTitle: { fontWeight: "900", fontSize: 13 },
  pointsSubtitle: { color: "#8C5C2A", fontSize: 10, marginTop: 3 },
  options: {
    marginTop: 18,
    backgroundColor: "#fff",
    borderRadius: 17,
    borderWidth: 1,
    overflow: "hidden",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#F3ECE4",
    gap: 10,
  },
  optionIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  optionText: { flex: 1 },
  optionTitle: { fontSize: 12, fontWeight: "800" },
  optionSubtitle: { fontSize: 10, marginTop: 3 },
  footer: {
    textAlign: "center",
    fontSize: 10,
    marginTop: 22,
  },
});
