import { Feather } from "@expo/vector-icons";
import { useSubmitContact } from "@workspace/api-client-react";
import React, { useState } from "react";
import {
  Alert,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

const CONTACT = {
  phone: "73044 10123",
  email: "info@krupatechcomputers.com",
  address: "Thane, Mumbai & Navi Mumbai",
  hours: "Mon - Sat: 9:00 AM - 7:00 PM",
  whatsapp: "917304410123",
};

export default function ContactScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const { mutate: submitContact, isPending } = useSubmitContact({
    mutation: {
      onSuccess: (data) => {
        Alert.alert("Message Sent!", data.message, [{ text: "OK" }]);
        setName("");
        setEmail("");
        setMessage("");
      },
      onError: () => {
        Alert.alert("Error", "Could not send message. Please try again.");
      },
    },
  });

  const handleCall = () => Linking.openURL(`tel:${CONTACT.phone.replace(/\s/g, "")}`);
  const handleWhatsApp = () => Linking.openURL(`https://wa.me/${CONTACT.whatsapp}`);
  const handleEmail = () => Linking.openURL(`mailto:${CONTACT.email}`);
  const handleMaps = () => Linking.openURL("https://maps.google.com/?q=Thane+Mumbai+Navi+Mumbai");

  const handleSend = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert("Please fill all fields");
      return;
    }
    submitContact({ data: { name: name.trim(), email: email.trim(), message: message.trim() } });
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: topPad + 16,
        paddingHorizontal: 16,
        paddingBottom: isWeb ? 34 : 24,
      }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.heading, { color: colors.foreground }]}>Contact Us</Text>
      <Text style={[styles.subheading, { color: colors.mutedForeground }]}>
        We're here to help with all your IT needs
      </Text>

      {/* Quick Action Buttons */}
      <View style={styles.quickActions}>
        <Pressable style={[styles.quickBtn, { backgroundColor: "#25d366" }]} onPress={handleWhatsApp}>
          <Feather name="message-circle" size={22} color="#fff" />
          <Text style={styles.quickBtnLabel}>WhatsApp</Text>
        </Pressable>
        <Pressable style={[styles.quickBtn, { backgroundColor: colors.primary }]} onPress={handleCall}>
          <Feather name="phone-call" size={22} color="#fff" />
          <Text style={styles.quickBtnLabel}>Call Now</Text>
        </Pressable>
        <Pressable style={[styles.quickBtn, { backgroundColor: colors.navy }]} onPress={handleEmail}>
          <Feather name="mail" size={22} color="#fff" />
          <Text style={styles.quickBtnLabel}>Email</Text>
        </Pressable>
      </View>

      {/* Info Cards */}
      <View style={styles.infoGrid}>
        <Pressable
          style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={handleCall}
        >
          <View style={[styles.infoIcon, { backgroundColor: colors.secondary }]}>
            <Feather name="phone" size={20} color={colors.primary} />
          </View>
          <Text style={[styles.infoLabel, { color: colors.mutedForeground }]}>Phone</Text>
          <Text style={[styles.infoValue, { color: colors.foreground }]}>{CONTACT.phone}</Text>
        </Pressable>

        <Pressable
          style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={handleEmail}
        >
          <View style={[styles.infoIcon, { backgroundColor: colors.secondary }]}>
            <Feather name="mail" size={20} color={colors.primary} />
          </View>
          <Text style={[styles.infoLabel, { color: colors.mutedForeground }]}>Email</Text>
          <Text style={[styles.infoValue, { color: colors.foreground }]} numberOfLines={1}>
            {CONTACT.email}
          </Text>
        </Pressable>

        <Pressable
          style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={handleMaps}
        >
          <View style={[styles.infoIcon, { backgroundColor: colors.secondary }]}>
            <Feather name="map-pin" size={20} color={colors.primary} />
          </View>
          <Text style={[styles.infoLabel, { color: colors.mutedForeground }]}>Location</Text>
          <Text style={[styles.infoValue, { color: colors.foreground }]}>{CONTACT.address}</Text>
        </Pressable>

        <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.infoIcon, { backgroundColor: colors.secondary }]}>
            <Feather name="clock" size={20} color={colors.primary} />
          </View>
          <Text style={[styles.infoLabel, { color: colors.mutedForeground }]}>Hours</Text>
          <Text style={[styles.infoValue, { color: colors.foreground }]}>{CONTACT.hours}</Text>
        </View>
      </View>

      {/* Message Form */}
      <View style={[styles.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.formTitle, { color: colors.foreground }]}>Send a Message</Text>

        <View style={styles.formField}>
          <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>Your Name</Text>
          <TextInput
            style={[styles.input, { borderColor: colors.border, color: colors.foreground, backgroundColor: colors.background }]}
            placeholder="Enter your name"
            placeholderTextColor={colors.mutedForeground}
            value={name}
            onChangeText={setName}
            editable={!isPending}
          />
        </View>

        <View style={styles.formField}>
          <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>Email Address</Text>
          <TextInput
            style={[styles.input, { borderColor: colors.border, color: colors.foreground, backgroundColor: colors.background }]}
            placeholder="Enter your email"
            placeholderTextColor={colors.mutedForeground}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            editable={!isPending}
          />
        </View>

        <View style={styles.formField}>
          <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>Message</Text>
          <TextInput
            style={[styles.input, styles.textarea, { borderColor: colors.border, color: colors.foreground, backgroundColor: colors.background }]}
            placeholder="How can we help you?"
            placeholderTextColor={colors.mutedForeground}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            value={message}
            onChangeText={setMessage}
            editable={!isPending}
          />
        </View>

        <Pressable
          style={[styles.sendBtn, { backgroundColor: isPending ? colors.mutedForeground : colors.primary }]}
          onPress={handleSend}
          disabled={isPending}
        >
          <Text style={styles.sendBtnText}>{isPending ? "Sending…" : "Send Message"}</Text>
          {!isPending && <Feather name="send" size={16} color="#fff" />}
        </Pressable>
      </View>

      {/* Social */}
      <View style={[styles.socialRow, { borderTopColor: colors.border }]}>
        {[
          { icon: "facebook" as const, color: "#1877f2", label: "Facebook", handler: () => {} },
          { icon: "linkedin" as const, color: "#0a66c2", label: "LinkedIn", handler: () => {} },
          { icon: "message-circle" as const, color: "#25d366", label: "WhatsApp", handler: handleWhatsApp },
        ].map((s) => (
          <Pressable key={s.label} style={[styles.socialBtn, { backgroundColor: s.color + "15", borderColor: s.color + "30" }]} onPress={s.handler}>
            <Feather name={s.icon} size={20} color={s.color} />
            <Text style={[styles.socialLabel, { color: s.color }]}>{s.label}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 28, fontWeight: "800" as const, marginBottom: 4, fontFamily: "Inter_700Bold" },
  subheading: { fontSize: 14, marginBottom: 20, fontFamily: "Inter_400Regular" },
  quickActions: { flexDirection: "row", gap: 10, marginBottom: 16 },
  quickBtn: { flex: 1, borderRadius: 14, padding: 14, alignItems: "center", gap: 6 },
  quickBtnLabel: { color: "#fff", fontSize: 12, fontWeight: "600" as const, fontFamily: "Inter_600SemiBold" },
  infoGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 20 },
  infoCard: {
    width: "48%",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  infoIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  infoLabel: { fontSize: 11, fontWeight: "600" as const, marginBottom: 3, fontFamily: "Inter_600SemiBold" },
  infoValue: { fontSize: 13, fontWeight: "600" as const, fontFamily: "Inter_600SemiBold" },
  formCard: { borderRadius: 16, padding: 16, borderWidth: 1, marginBottom: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 3 },
  formTitle: { fontSize: 18, fontWeight: "700" as const, marginBottom: 16, fontFamily: "Inter_700Bold" },
  formField: { marginBottom: 12 },
  fieldLabel: { fontSize: 12, fontWeight: "600" as const, marginBottom: 6, fontFamily: "Inter_600SemiBold" },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, fontFamily: "Inter_400Regular" },
  textarea: { height: 100, paddingTop: 10 },
  sendBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 12, paddingVertical: 14, marginTop: 4 },
  sendBtnText: { color: "#fff", fontSize: 15, fontWeight: "700" as const, fontFamily: "Inter_700Bold" },
  socialRow: { flexDirection: "row", gap: 10, paddingTop: 16, borderTopWidth: 1 },
  socialBtn: { flex: 1, borderRadius: 12, padding: 12, alignItems: "center", gap: 6, borderWidth: 1 },
  socialLabel: { fontSize: 12, fontWeight: "600" as const, fontFamily: "Inter_600SemiBold" },
});
