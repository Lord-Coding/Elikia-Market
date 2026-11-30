import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import ScreenContainer from "@/components/ScreenContainer";
import { useTheme } from "@/hooks/use-theme";

export type AuthMode = "welcome" | "login" | "register" | "reset-password";

type AuthFieldProps = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: TextInputProps["keyboardType"];
  autoCapitalize?: TextInputProps["autoCapitalize"];
  textContentType?: TextInputProps["textContentType"];
  secure?: boolean;
};

function AuthField({
  label,
  icon,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  autoCapitalize = "sentences",
  textContentType,
  secure = false,
}: AuthFieldProps) {
  const theme = useTheme();
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <View style={styles.field}>
      <Text style={[styles.fieldLabel, { color: theme.text }]}>{label}</Text>
      <View
        style={[
          styles.inputShell,
          { backgroundColor: theme.tabBar, borderColor: theme.border },
        ]}
      >
        <Ionicons name={icon} size={19} color={theme.textSecondary} />
        <TextInput
          accessibilityLabel={label}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          keyboardType={keyboardType}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.inactive}
          secureTextEntry={secure && !passwordVisible}
          style={[styles.input, { color: theme.text }]}
          textContentType={
            textContentType ??
            (secure
              ? "newPassword"
              : keyboardType === "email-address"
                ? "emailAddress"
                : "none")
          }
          value={value}
        />
        {secure ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              passwordVisible ? "Masquer le mot de passe" : "Afficher le mot de passe"
            }
            onPress={() => setPasswordVisible((visible) => !visible)}
            hitSlop={8}
          >
            <Ionicons
              name={passwordVisible ? "eye-off-outline" : "eye-outline"}
              size={19}
              color={theme.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

export default function AuthScreen({ mode }: { mode: AuthMode }) {
  const theme = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [feedback, setFeedback] = useState("");
  const [hasError, setHasError] = useState(false);

  const isWelcome = mode === "welcome";
  const isRegister = mode === "register";
  const isResetPassword = mode === "reset-password";

  const submit = () => {
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!validEmail) {
      setHasError(true);
      setFeedback("Saisis une adresse e-mail valide.");
      return;
    }

    if (isRegister && !name.trim()) {
      setHasError(true);
      setFeedback("Saisis ton nom pour créer un compte.");
      return;
    }

    if (!isResetPassword && password.length < 8) {
      setHasError(true);
      setFeedback("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    if (isRegister && password !== confirmation) {
      setHasError(true);
      setFeedback("Les mots de passe ne correspondent pas.");
      return;
    }

    setHasError(false);
    setFeedback(
      isResetPassword
        ? "La réinitialisation sera disponible après la connexion du service d’authentification."
        : "La connexion au service d’authentification n’est pas encore configurée.",
    );
  };

  if (isWelcome) {
    return (
      <ScreenContainer>
        <View style={styles.welcomePage}>
          <View
            style={[
              styles.welcomeArtwork,
              { backgroundColor: theme.primary },
            ]}
          >
            <View
              style={[
                styles.welcomeLogo,
                { backgroundColor: theme.secondary },
              ]}
            >
              <Ionicons name="leaf" size={34} color={theme.textOnSecondary} />
            </View>
            <Text style={[styles.welcomeBrand, { color: theme.white }]}>
              ELIKIA
            </Text>
            <Text style={[styles.welcomeTagline, { color: theme.white }]}>
              Le goût de chez nous
            </Text>
            <Ionicons
              name="nutrition-outline"
              size={112}
              color={theme.white}
              style={styles.welcomeIllustration}
            />
          </View>

          <View style={styles.welcomeContent}>
            <Text style={[styles.welcomeTitle, { color: theme.text }]}>
              Les saveurs du terroir, chez vous.
            </Text>
            <Text style={[styles.welcomeDescription, { color: theme.textSecondary }]}>
              Découvrez des produits naturels et locaux, sélectionnés avec soin.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/(auth)/register")}
              style={[styles.primaryButton, { backgroundColor: theme.primary }]}
            >
              <Text style={[styles.primaryButtonText, { color: theme.white }]}>
                Créer un compte
              </Text>
              <Ionicons name="arrow-forward" size={18} color={theme.white} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/(auth)/login")}
              style={[styles.secondaryButton, { borderColor: theme.border }]}
            >
              <Text style={[styles.secondaryButtonText, { color: theme.text }]}>
                Se connecter
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.replace("/")}
              style={styles.guestButton}
            >
              <Text style={[styles.guestText, { color: theme.textSecondary }]}>
                Continuer sans compte
              </Text>
            </Pressable>
          </View>
        </View>
      </ScreenContainer>
    );
  }

  const title = isResetPassword
    ? "Mot de passe oublié ?"
    : isRegister
      ? "Créer un compte"
      : "Content de te revoir";
  const footerPrompt = isResetPassword
    ? "Tu te souviens de ton mot de passe ?"
    : isRegister
      ? "Tu as déjà un compte ?"
      : "Nouveau chez ELIKIA ?";
  const footerRoute =
    isRegister || isResetPassword ? "/(auth)/login" : "/(auth)/register";
  const footerAction =
    isRegister || isResetPassword ? "Se connecter" : "Créer un compte";
  const description = isResetPassword
    ? "Saisis ton adresse e-mail pour réinitialiser ton mot de passe."
    : isRegister
      ? "Rejoins ELIKIA et retrouve les saveurs de chez nous."
      : "Connecte-toi pour retrouver ton espace ELIKIA.";

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.authContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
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

        <View style={styles.authHeading}>
          <View style={[styles.authLogo, { backgroundColor: theme.secondary }]}>
            <Ionicons name="leaf" size={23} color={theme.textOnSecondary} />
          </View>
          <Text style={[styles.authTitle, { color: theme.text }]}>{title}</Text>
          <Text style={[styles.authDescription, { color: theme.textSecondary }]}>
            {description}
          </Text>
        </View>

        {isRegister ? (
          <AuthField
            label="Nom complet"
            icon="person-outline"
            value={name}
            onChangeText={setName}
            placeholder="Ex. Amina Koné"
          />
        ) : null}
        <AuthField
          label="Adresse e-mail"
          icon="mail-outline"
          value={email}
          onChangeText={setEmail}
          placeholder="nom@exemple.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {!isResetPassword ? (
          <AuthField
            label="Mot de passe"
            icon="lock-closed-outline"
            value={password}
            onChangeText={setPassword}
            placeholder="8 caractères minimum"
            autoCapitalize="none"
            textContentType={isRegister ? "newPassword" : "password"}
            secure
          />
        ) : null}
        {isRegister ? (
          <AuthField
            label="Confirmer le mot de passe"
            icon="lock-closed-outline"
            value={confirmation}
            onChangeText={setConfirmation}
            placeholder="Répète ton mot de passe"
            autoCapitalize="none"
            secure
          />
        ) : null}

        {mode === "login" ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push("/(auth)/reset-password")}
            style={styles.forgotButton}
          >
            <Text style={[styles.linkText, { color: theme.primary }]}>
              Mot de passe oublié ?
            </Text>
          </Pressable>
        ) : null}

        {feedback ? (
          <Text
            accessibilityRole="alert"
            style={[
              styles.feedback,
              { color: hasError ? theme.danger : theme.textSecondary },
            ]}
          >
            {feedback}
          </Text>
        ) : null}

        <Pressable
          accessibilityRole="button"
          onPress={submit}
          style={[styles.primaryButton, { backgroundColor: theme.primary }]}
        >
          <Text style={[styles.primaryButtonText, { color: theme.white }]}>
            {isResetPassword
              ? "Envoyer le lien"
              : isRegister
                ? "Créer mon compte"
                : "Se connecter"}
          </Text>
          <Ionicons name="arrow-forward" size={18} color={theme.white} />
        </Pressable>

        <View style={styles.authFooter}>
          <Text style={[styles.footerText, { color: theme.textSecondary }]}>
            {footerPrompt}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push(footerRoute)}
          >
            <Text style={[styles.linkText, { color: theme.primary }]}>
              {footerAction}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  welcomePage: {
    flex: 1,
    justifyContent: "space-between",
    paddingVertical: 18,
  },
  welcomeArtwork: {
    flex: 1,
    minHeight: 270,
    maxHeight: 390,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  welcomeLogo: {
    width: 68,
    height: 68,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  welcomeBrand: {
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: 3,
    marginTop: 16,
  },
  welcomeTagline: {
    fontSize: 13,
    marginTop: 4,
  },
  welcomeIllustration: {
    position: "absolute",
    right: -17,
    bottom: -19,
    opacity: 0.12,
  },
  welcomeContent: {
    paddingTop: 26,
  },
  welcomeTitle: {
    fontSize: 27,
    lineHeight: 33,
    fontWeight: "900",
  },
  welcomeDescription: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 22,
  },
  authContent: {
    flexGrow: 1,
    paddingTop: 8,
    paddingBottom: 30,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  authHeading: {
    marginTop: 25,
    marginBottom: 24,
  },
  authLogo: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  authTitle: {
    fontSize: 26,
    fontWeight: "900",
  },
  authDescription: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 7,
  },
  field: {
    marginBottom: 15,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 7,
  },
  inputShell: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    gap: 10,
  },
  input: {
    flex: 1,
    minHeight: 50,
    fontSize: 14,
    paddingVertical: 0,
  },
  forgotButton: {
    alignSelf: "flex-end",
    paddingVertical: 4,
    marginTop: -4,
    marginBottom: 14,
  },
  feedback: {
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 14,
  },
  primaryButton: {
    minHeight: 52,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingHorizontal: 16,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: "800",
  },
  secondaryButton: {
    minHeight: 50,
    borderWidth: 1,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: "700",
  },
  guestButton: {
    alignItems: "center",
    paddingVertical: 14,
  },
  guestText: {
    fontSize: 12,
    fontWeight: "700",
  },
  authFooter: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    marginTop: 23,
  },
  footerText: {
    fontSize: 12,
  },
  linkText: {
    fontSize: 12,
    fontWeight: "800",
  },
});
