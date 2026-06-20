import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");

const SERVICES = [
  { icon: "monitor" as const, label: "Computers" },
  { icon: "printer" as const, label: "Printers" },
  { icon: "wifi" as const, label: "Networking" },
  { icon: "server" as const, label: "Servers" },
  { icon: "camera" as const, label: "CCTV" },
  { icon: "lock" as const, label: "Access Ctrl" },
  { icon: "phone" as const, label: "PBX/EPABX" },
  { icon: "shield" as const, label: "AMC" },
];

const STATS = [
  { value: "18+", label: "Years", icon: "award" as const },
  { value: "1000+", label: "Clients", icon: "users" as const },
  { value: "5000+", label: "Projects", icon: "check-circle" as const },
  { value: "24/7", label: "Support", icon: "headphones" as const },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const isWeb = Platform.OS === "web";

  const topPad = isWeb ? 67 : insets.top;

  const styles = makeStyles(colors);

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: isWeb ? 34 : 24 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero */}
      <View style={[styles.hero, { paddingTop: topPad + 20 }]}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>18+ YEARS OF EXCELLENCE</Text>
        </View>
        <Text style={styles.heroTitle}>
          Your Trusted{"\n"}
          <Text style={styles.heroTitleAccent}>IT Partner</Text>
          {"\n"}in Pune
        </Text>
        <Text style={styles.heroSubtitle}>
          Hardware · Networking · CCTV · Server Security
        </Text>
        <View style={styles.heroActions}>
          <Pressable
            style={[styles.heroCta, { backgroundColor: colors.card }]}
            onPress={() => router.push("/(tabs)/contact")}
          >
            <Feather name="phone" size={16} color={colors.primary} />
            <Text style={[styles.heroCtaText, { color: colors.primary }]}>
              Call Us
            </Text>
          </Pressable>
          <Pressable
            style={[styles.heroCta, { backgroundColor: "rgba(255,255,255,0.15)" }]}
            onPress={() => router.push("/(tabs)/services")}
          >
            <Text style={[styles.heroCtaText, { color: "#fff" }]}>
              Services
            </Text>
            <Feather name="arrow-right" size={16} color="#fff" />
          </Pressable>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {STATS.map((s) => (
          <View key={s.label} style={[styles.statCard, { backgroundColor: colors.card }]}>
            <View style={[styles.statIconWrap, { backgroundColor: colors.secondary }]}>
              <Feather name={s.icon} size={18} color={colors.primary} />
            </View>
            <Text style={[styles.statValue, { color: colors.primary }]}>{s.value}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Services Grid */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Our Services</Text>
          <Pressable onPress={() => router.push("/(tabs)/services")}>
            <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
          </Pressable>
        </View>
        <View style={styles.servicesGrid}>
          {SERVICES.map((s) => (
            <Pressable
              key={s.label}
              style={[styles.serviceCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => router.push("/(tabs)/services")}
            >
              <View style={[styles.serviceIconWrap, { backgroundColor: colors.secondary }]}>
                <Feather name={s.icon} size={22} color={colors.primary} />
              </View>
              <Text style={[styles.serviceLabel, { color: colors.foreground }]}>{s.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* AMC Banner */}
      <View style={styles.section}>
        <Pressable
          style={[styles.amcBanner, { backgroundColor: colors.primary }]}
          onPress={() => router.push("/(tabs)/services")}
        >
          <View style={styles.amcLeft}>
            <View style={[styles.amcIconWrap, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
              <Feather name="shield" size={28} color="#fff" />
            </View>
          </View>
          <View style={styles.amcContent}>
            <Text style={styles.amcTitle}>Annual Maintenance Contract</Text>
            <Text style={styles.amcDesc}>Keep your IT running 24/7 with our AMC plans</Text>
          </View>
          <Feather name="chevron-right" size={20} color="#fff" />
        </Pressable>
      </View>

      {/* Quick Contact */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, marginBottom: 12 }]}>
          Reach Us
        </Text>
        <View style={styles.contactRow}>
          <Pressable style={[styles.contactCard, { backgroundColor: colors.whatsapp }]}>
            <Feather name="message-circle" size={22} color="#fff" />
            <Text style={styles.contactCardLabel}>WhatsApp</Text>
          </Pressable>
          <Pressable style={[styles.contactCard, { backgroundColor: colors.primary }]}>
            <Feather name="phone" size={22} color="#fff" />
            <Text style={styles.contactCardLabel}>Call Now</Text>
          </Pressable>
          <Pressable style={[styles.contactCard, { backgroundColor: colors.navy }]}>
            <Feather name="mail" size={22} color="#fff" />
            <Text style={styles.contactCardLabel}>Email Us</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

function makeStyles(colors: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    scroll: { flex: 1 },
    hero: {
      backgroundColor: colors.primary,
      paddingHorizontal: 20,
      paddingBottom: 40,
    },
    heroBadge: {
      alignSelf: "flex-start",
      backgroundColor: "rgba(255,255,255,0.2)",
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 5,
      marginBottom: 16,
    },
    heroBadgeText: {
      color: "#fff",
      fontSize: 11,
      fontWeight: "700" as const,
      letterSpacing: 1,
    },
    heroTitle: {
      fontSize: 34,
      fontWeight: "800" as const,
      color: "#fff",
      lineHeight: 42,
      marginBottom: 10,
      fontFamily: "Inter_700Bold",
    },
    heroTitleAccent: {
      color: "#c7d9ff",
    },
    heroSubtitle: {
      color: "rgba(255,255,255,0.75)",
      fontSize: 14,
      marginBottom: 24,
      fontFamily: "Inter_400Regular",
    },
    heroActions: {
      flexDirection: "row",
      gap: 12,
    },
    heroCta: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 10,
    },
    heroCtaText: {
      fontWeight: "600" as const,
      fontSize: 14,
      fontFamily: "Inter_600SemiBold",
    },
    statsRow: {
      flexDirection: "row",
      gap: 10,
      paddingHorizontal: 16,
      marginTop: -20,
      marginBottom: 8,
    },
    statCard: {
      flex: 1,
      borderRadius: 14,
      padding: 12,
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 3,
    },
    statIconWrap: {
      width: 36,
      height: 36,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 6,
    },
    statValue: {
      fontSize: 18,
      fontWeight: "800" as const,
      fontFamily: "Inter_700Bold",
    },
    statLabel: {
      fontSize: 10,
      marginTop: 1,
      fontFamily: "Inter_400Regular",
    },
    section: {
      paddingHorizontal: 16,
      marginTop: 20,
    },
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "700" as const,
      fontFamily: "Inter_700Bold",
    },
    seeAll: {
      fontSize: 13,
      fontWeight: "600" as const,
      fontFamily: "Inter_600SemiBold",
    },
    servicesGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10,
    },
    serviceCard: {
      width: (width - 52) / 4,
      borderRadius: 14,
      padding: 10,
      alignItems: "center",
      borderWidth: 1,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 4,
      elevation: 2,
    },
    serviceIconWrap: {
      width: 44,
      height: 44,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 6,
    },
    serviceLabel: {
      fontSize: 10,
      fontWeight: "600" as const,
      textAlign: "center",
      fontFamily: "Inter_600SemiBold",
    },
    amcBanner: {
      borderRadius: 16,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    amcLeft: {},
    amcIconWrap: {
      width: 52,
      height: 52,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
    },
    amcContent: { flex: 1 },
    amcTitle: {
      color: "#fff",
      fontWeight: "700" as const,
      fontSize: 15,
      fontFamily: "Inter_700Bold",
    },
    amcDesc: {
      color: "rgba(255,255,255,0.75)",
      fontSize: 12,
      marginTop: 2,
      fontFamily: "Inter_400Regular",
    },
    contactRow: {
      flexDirection: "row",
      gap: 10,
    },
    contactCard: {
      flex: 1,
      borderRadius: 14,
      padding: 14,
      alignItems: "center",
      gap: 6,
    },
    contactCardLabel: {
      color: "#fff",
      fontSize: 12,
      fontWeight: "600" as const,
      fontFamily: "Inter_600SemiBold",
    },
    whatsapp: { backgroundColor: "#25d366" },
  });
}
