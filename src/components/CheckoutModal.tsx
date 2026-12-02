import { useState } from "react";
import * as Burnt from "burnt";
import { Ionicons } from "@expo/vector-icons";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useTheme } from "@/hooks/use-theme";
import {
  CONGO_PHONE_PREFIX,
  isValidCongoPhone,
  normalizeCongoPhone,
} from "@/utils/phone";

type PaymentMethod = "mtn" | "airtel" | "cash";
type CheckoutStep = 1 | 2 | 3 | 4;

type CheckoutModalProps = {
  visible: boolean;
  subtotal: number;
  onClose: () => void;
};

const paymentMethods: {
  id: PaymentMethod;
  label: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    id: "mtn",
    label: "MTN Mobile Money",
    description: "Paiement mobile",
    icon: "phone-portrait-outline",
  },
  {
    id: "airtel",
    label: "Airtel Money",
    description: "Paiement mobile",
    icon: "phone-portrait-outline",
  },
  {
    id: "cash",
    label: "Espèces à la livraison",
    description: "Paiement à la réception",
    icon: "cash-outline",
  },
];

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

export default function CheckoutModal({
  visible,
  subtotal,
  onClose,
}: CheckoutModalProps) {
  const theme = useTheme();
  const [step, setStep] = useState<CheckoutStep>(1);
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [paymentPhone, setPaymentPhone] = useState("");
  const [error, setError] = useState("");

  const reset = () => {
    setStep(1);
    setError("");
    onClose();
  };

  const showError = (message: string) => {
    setError(message);
    Burnt.toast({
      title: "Informations manquantes",
      message,
      preset: "error",
      haptic: "error",
    });
  };

  const continueCheckout = () => {
    setError("");

    if (step === 1) {
      if (!address.trim()) {
        showError("Saisis ton adresse de livraison.");
        return;
      }
      if (!paymentMethod) {
        showError("Choisis un moyen de paiement.");
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (paymentMethod !== "cash" && !isValidCongoPhone(paymentPhone)) {
        showError("Le numéro mobile money doit commencer par 04, 05 ou 06 et contenir 9 chiffres.");
        return;
      }
      setStep(3);
      return;
    }

    const message =
      "Le service marchand n’est pas encore connecté. La commande et le paiement ne sont pas validés.";
    setStep(4);
    Burnt.toast({
      title: "Commande non envoyée",
      message,
      preset: "none",
    });
  };

  const selectedPayment = paymentMethods.find(
    (method) => method.id === paymentMethod,
  );

  return (
    <Modal
      animationType="fade"
      onRequestClose={reset}
      transparent
      visible={visible}
    >
      <View style={styles.backdrop}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.keyboardAvoider}
        >
          <View
            style={[
              styles.modal,
              { backgroundColor: theme.background, borderColor: theme.border },
            ]}
          >
            <View style={styles.modalHeader}>
              <View style={styles.headerText}>
                <Text style={[styles.title, { color: theme.text }]}>
                  {step === 1
                    ? "Livraison et paiement"
                    : step === 2
                      ? "Détails du paiement"
                      : step === 3
                        ? "Vérifier la commande"
                        : "Statut de la commande"}
                </Text>
                <Text style={[styles.stepLabel, { color: theme.textSecondary }]}>
                  {step < 4 ? `Étape ${step} sur 3` : "Information"}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Fermer"
                hitSlop={8}
                onPress={reset}
                style={[
                  styles.closeButton,
                  { backgroundColor: theme.tabBar },
                ]}
              >
                <Ionicons name="close" size={20} color={theme.text} />
              </Pressable>
            </View>

            <View style={styles.progressRow}>
              {[1, 2, 3].map((progressStep) => (
                <View
                  key={progressStep}
                  style={[
                    styles.progressSegment,
                    {
                      backgroundColor:
                        progressStep <= Math.min(step, 3)
                          ? theme.primary
                          : theme.border,
                    },
                  ]}
                />
              ))}
            </View>

            <ScrollView
              contentContainerStyle={styles.body}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {step === 1 ? (
                <>
                  <Text style={[styles.label, { color: theme.text }]}>
                    Adresse de livraison
                  </Text>
                  <TextInput
                    accessibilityLabel="Adresse de livraison"
                    multiline
                    onChangeText={setAddress}
                    placeholder="Quartier, rue, repère..."
                    placeholderTextColor={theme.inactive}
                    style={[
                      styles.addressInput,
                      {
                        backgroundColor: theme.tabBar,
                        borderColor: theme.border,
                        color: theme.text,
                      },
                    ]}
                    value={address}
                  />
                  <Text style={[styles.label, styles.paymentLabel, { color: theme.text }]}>
                    Moyen de paiement
                  </Text>
                  <View style={styles.paymentOptions}>
                    {paymentMethods.map((method) => {
                      const selected = paymentMethod === method.id;
                      return (
                        <Pressable
                          accessibilityRole="radio"
                          accessibilityState={{ checked: selected }}
                          key={method.id}
                          onPress={() => setPaymentMethod(method.id)}
                          style={[
                            styles.paymentOption,
                            {
                              backgroundColor: selected
                                ? theme.secondary
                                : theme.tabBar,
                              borderColor: selected
                                ? theme.primary
                                : theme.border,
                            },
                          ]}
                        >
                          <Ionicons
                            name={method.icon}
                            size={21}
                            color={theme.primary}
                          />
                          <View style={styles.paymentText}>
                            <Text style={[styles.paymentTitle, { color: theme.text }]}>
                              {method.label}
                            </Text>
                            <Text style={[styles.paymentDescription, { color: theme.textSecondary }]}>
                              {method.description}
                            </Text>
                          </View>
                          <Ionicons
                            name={selected ? "checkmark-circle" : "ellipse-outline"}
                            size={20}
                            color={selected ? theme.primary : theme.textSecondary}
                          />
                        </Pressable>
                      );
                    })}
                  </View>
                  <View style={[styles.feeNote, { backgroundColor: theme.tabBar }]}>
                    <Ionicons name="information-circle-outline" size={18} color={theme.primary} />
                    <Text style={[styles.feeText, { color: theme.textSecondary }]}>
                      Frais de livraison : calculés selon l’adresse (FCFA).
                    </Text>
                  </View>
                </>
              ) : null}

              {step === 2 ? (
                <>
                  <View
                    style={[
                      styles.paymentIcon,
                      { backgroundColor: theme.secondary },
                    ]}
                  >
                    <Ionicons
                      name={paymentMethod === "cash" ? "cash-outline" : "phone-portrait-outline"}
                      size={28}
                      color={theme.primary}
                    />
                  </View>
                  <Text style={[styles.instructionTitle, { color: theme.text }]}>
                    {selectedPayment?.label}
                  </Text>
                  {paymentMethod === "cash" ? (
                    <Text style={[styles.instructionText, { color: theme.textSecondary }]}>
                      Le règlement se fera en espèces lors de la livraison.
                    </Text>
                  ) : (
                    <>
                      <Text style={[styles.instructionText, { color: theme.textSecondary }]}>
                        Indique le numéro associé à ton compte {selectedPayment?.label}.
                        Les instructions de paiement seront fournies par le service marchand.
                      </Text>
                      <Text style={[styles.label, styles.mobileLabel, { color: theme.text }]}>
                        Numéro Mobile Money
                      </Text>
                      <View
                        style={[
                          styles.phoneInputWrap,
                          { backgroundColor: theme.tabBar, borderColor: theme.border },
                        ]}
                      >
                        <Text style={[styles.phonePrefix, { color: theme.primary }]}>
                          {CONGO_PHONE_PREFIX}
                        </Text>
                        <TextInput
                          accessibilityLabel="Numéro Mobile Money"
                          keyboardType="phone-pad"
                          maxLength={9}
                          onChangeText={(value) =>
                            setPaymentPhone(normalizeCongoPhone(value))
                          }
                          placeholder="06 123 45 67"
                          placeholderTextColor={theme.inactive}
                          style={[styles.phoneInput, { color: theme.text }]}
                          value={paymentPhone}
                        />
                      </View>
                    </>
                  )}
                  <View style={[styles.feeNote, { backgroundColor: theme.tabBar }]}>
                    <Ionicons name="location-outline" size={18} color={theme.primary} />
                    <Text style={[styles.feeText, { color: theme.textSecondary }]}>
                      {address}
                    </Text>
                  </View>
                </>
              ) : null}

              {step === 3 ? (
                <>
                  <Text style={[styles.instructionText, { color: theme.textSecondary }]}>
                    Vérifie les informations avant de valider.
                  </Text>
                  <View
                    style={[
                      styles.reviewCard,
                      { backgroundColor: theme.tabBar, borderColor: theme.border },
                    ]}
                  >
                    <Text style={[styles.reviewHeading, { color: theme.text }]}>
                      Livraison
                    </Text>
                    <Text style={[styles.reviewValue, { color: theme.textSecondary }]}>
                      {address}
                    </Text>
                    <View style={[styles.reviewDivider, { backgroundColor: theme.border }]} />
                    <Text style={[styles.reviewHeading, { color: theme.text }]}>
                      Paiement
                    </Text>
                    <Text style={[styles.reviewValue, { color: theme.textSecondary }]}>
                      {selectedPayment?.label}
                      {paymentMethod !== "cash" ? ` · +242 ${paymentPhone}` : ""}
                    </Text>
                    <View style={[styles.reviewDivider, { backgroundColor: theme.border }]} />
                    <View style={styles.priceLine}>
                      <Text style={[styles.reviewValue, { color: theme.textSecondary }]}>
                        Sous-total
                      </Text>
                      <Text style={[styles.priceValue, { color: theme.text }]}>
                        {formatPrice(subtotal)}
                      </Text>
                    </View>
                    <View style={styles.priceLine}>
                      <Text style={[styles.reviewValue, { color: theme.textSecondary }]}>
                        Livraison
                      </Text>
                      <Text style={[styles.priceValue, { color: theme.textSecondary }]}>
                        À calculer (FCFA)
                      </Text>
                    </View>
                    <View style={[styles.reviewDivider, { backgroundColor: theme.border }]} />
                    <View style={styles.priceLine}>
                      <Text style={[styles.totalLabel, { color: theme.text }]}>
                        Total provisoire
                      </Text>
                      <Text style={[styles.totalValue, { color: theme.primary }]}>
                        {formatPrice(subtotal)}
                      </Text>
                    </View>
                  </View>
                </>
              ) : null}
              {step === 4 ? (
                <View
                  style={[
                    styles.statusCard,
                    { backgroundColor: theme.tabBar, borderColor: theme.border },
                  ]}
                >
                  <View
                    style={[
                      styles.statusIcon,
                      { backgroundColor: theme.secondary },
                    ]}
                  >
                    <Ionicons
                      name="information-circle-outline"
                      size={30}
                      color={theme.textOnSecondary}
                    />
                  </View>
                  <Text style={[styles.statusTitle, { color: theme.text }]}>
                    Commande non transmise
                  </Text>
                  <Text style={[styles.statusDescription, { color: theme.textSecondary }]}>
                    Le service marchand et le paiement ne sont pas encore connectés.
                    Aucun paiement n’a été effectué et tes articles restent dans le panier.
                  </Text>
                </View>
              ) : null}

              {error && step < 4 ? (
                <Text accessibilityRole="alert" style={[styles.error, { color: theme.danger }]}>
                  {error}
                </Text>
              ) : null}
            </ScrollView>

            <View style={styles.actions}>
              {step > 1 && step < 4 ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setError("");
                    setStep((current) => (current - 1) as CheckoutStep);
                  }}
                  style={[styles.backAction, { borderColor: theme.border }]}
                >
                  <Text style={[styles.backActionText, { color: theme.text }]}>
                    Retour
                  </Text>
                </Pressable>
              ) : null}
              {step === 4 ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={reset}
                  style={[styles.primaryAction, { backgroundColor: theme.primary }]}
                >
                  <Text style={[styles.primaryActionText, { color: theme.white }]}>
                    Fermer
                  </Text>
                </Pressable>
              ) : (
                <Pressable
                  accessibilityRole="button"
                  onPress={continueCheckout}
                  style={[styles.primaryAction, { backgroundColor: theme.primary }]}
                >
                  <Text style={[styles.primaryActionText, { color: theme.white }]}>
                    {step === 1
                      ? "Continuer"
                      : step === 2
                        ? "Vérifier la commande"
                        : "Valider la commande"}
                  </Text>
                  <Ionicons name="arrow-forward" size={17} color={theme.white} />
                </Pressable>
              )}
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.58)",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
  },
  keyboardAvoider: {
    width: "100%",
    maxWidth: 480,
  },
  modal: {
    width: "100%",
    maxHeight: "88%",
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: "900",
  },
  stepLabel: {
    fontSize: 11,
    marginTop: 3,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  progressRow: {
    flexDirection: "row",
    gap: 6,
    marginTop: 16,
  },
  progressSegment: {
    height: 4,
    flex: 1,
    borderRadius: 2,
  },
  body: {
    paddingTop: 18,
    paddingBottom: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 7,
  },
  addressInput: {
    minHeight: 76,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    textAlignVertical: "top",
  },
  paymentLabel: {
    marginTop: 17,
  },
  paymentOptions: {
    gap: 8,
  },
  paymentOption: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    gap: 10,
  },
  paymentText: {
    flex: 1,
  },
  paymentTitle: {
    fontSize: 12,
    fontWeight: "800",
  },
  paymentDescription: {
    fontSize: 10,
    marginTop: 2,
  },
  feeNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 10,
    borderRadius: 12,
    marginTop: 13,
  },
  feeText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
  },
  paymentIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 13,
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: "900",
    textAlign: "center",
  },
  instructionText: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 7,
  },
  statusCard: {
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginTop: 16,
  },
  statusIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: "900",
    textAlign: "center",
  },
  statusDescription: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 7,
  },
  mobileLabel: {
    marginTop: 19,
  },
  phoneInputWrap: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 12,
  },
  phonePrefix: {
    fontSize: 13,
    fontWeight: "800",
    paddingRight: 10,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: "#888",
  },
  phoneInput: {
    flex: 1,
    height: 46,
    marginLeft: 10,
    fontSize: 13,
  },
  reviewCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginTop: 15,
  },
  reviewHeading: {
    fontSize: 12,
    fontWeight: "800",
    marginTop: 3,
  },
  reviewValue: {
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },
  reviewDivider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 11,
  },
  priceLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    gap: 8,
  },
  priceValue: {
    fontSize: 11,
    fontWeight: "700",
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: "900",
  },
  totalValue: {
    fontSize: 13,
    fontWeight: "900",
  },
  error: {
    fontSize: 11,
    lineHeight: 16,
    marginTop: 10,
  },
  actions: {
    flexDirection: "row",
    gap: 9,
    paddingTop: 12,
  },
  backAction: {
    minHeight: 48,
    paddingHorizontal: 15,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: 14,
  },
  backActionText: {
    fontSize: 12,
    fontWeight: "800",
  },
  primaryAction: {
    minHeight: 48,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  primaryActionText: {
    fontSize: 12,
    fontWeight: "800",
  },
});
