import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import ScreenContainer from "@/components/ScreenContainer";
import { useTheme } from "@/hooks/use-theme";

export default function NotificationsScreen() {
  const theme = useTheme();

  return (
    <ScreenContainer>
      <View style={styles.page}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Retour"
            onPress={() => router.back()}
            style={[
              styles.backButton,
              { backgroundColor: theme.tabBar, borderColor: theme.border },
            ]}
          >
            <Ionicons name="arrow-back" size={20} color={theme.text} />
          </Pressable>
          <Text style={[styles.title, { color: theme.text }]}>
            Notifications
          </Text>
          <View style={styles.headerSpacer} />
        </View>

        <View
          style={[
            styles.emptyCard,
            { backgroundColor: theme.tabBar, borderColor: theme.border },
          ]}
        >
          <View
            style={[
              styles.iconWrap,
              { backgroundColor: theme.secondary },
            ]}
          >
            <Ionicons
              name="notifications-outline"
              size={32}
              color={theme.textOnSecondary}
            />
          </View>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>
            Tout est à jour
          </Text>
          <Text style={[styles.emptyDescription, { color: theme.textSecondary }]}>
            Vous retrouverez ici les nouveautés et les informations importantes
            concernant vos commandes.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace("/(tabs)")}
            style={[styles.homeButton, { backgroundColor: theme.primary }]}
          >
            <Text style={[styles.homeButtonText, { color: theme.white }]}>
              Retour à l’accueil
            </Text>
          </Pressable>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "900",
  },
  headerSpacer: {
    width: 42,
  },
  emptyCard: {
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 22,
    paddingHorizontal: 24,
    paddingVertical: 30,
    marginTop: 22,
  },
  iconWrap: {
    width: 68,
    height: 68,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 17,
  },
  emptyTitle: {
    fontSize: 19,
    fontWeight: "900",
    textAlign: "center",
  },
  emptyDescription: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 8,
  },
  homeButton: {
    minHeight: 46,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    marginTop: 22,
  },
  homeButtonText: {
    fontSize: 13,
    fontWeight: "800",
  },
});
