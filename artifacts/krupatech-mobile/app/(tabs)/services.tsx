import { Feather } from "@expo/vector-icons";
import { useGetServices } from "@workspace/api-client-react";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function ServicesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;
  const [expanded, setExpanded] = useState<string | null>(null);

  const { data: services, isLoading, isError, refetch } = useGetServices();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: topPad + 16,
        paddingHorizontal: 16,
        paddingBottom: isWeb ? 34 : 24,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.heading, { color: colors.foreground }]}>Our Services</Text>
      <Text style={[styles.subheading, { color: colors.mutedForeground }]}>
        Comprehensive IT solutions for your business
      </Text>

      {/* AMC Highlight */}
      <View style={[styles.amcCard, { backgroundColor: colors.primary }]}>
        <View style={styles.amcRow}>
          <View style={[styles.amcIconWrap, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
            <Feather name="shield" size={24} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.amcTitle}>Annual Maintenance Contract</Text>
            <Text style={styles.amcDesc}>
              Protect your entire IT infrastructure with a comprehensive AMC plan.
              Priority support · Preventive maintenance · Reduced downtime.
            </Text>
          </View>
        </View>
        <View style={styles.amcBenefits}>
          {["Regular visits", "Fast response", "Remote & on-site support", "Network monitoring"].map((b) => (
            <View key={b} style={styles.amcBenefit}>
              <Feather name="check-circle" size={13} color="rgba(255,255,255,0.9)" />
              <Text style={styles.amcBenefitText}>{b}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Services List */}
      {isLoading && (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 32 }} />
      )}

      {isError && (
        <View style={[styles.errorBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="alert-circle" size={24} color={colors.destructive} />
          <Text style={[styles.errorText, { color: colors.foreground }]}>Could not load services</Text>
          <Pressable style={[styles.retryBtn, { backgroundColor: colors.primary }]} onPress={() => refetch()}>
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        </View>
      )}

      {services && (
        <View style={{ marginTop: 20, gap: 10 }}>
          {services.map((s) => {
            const isOpen = expanded === s.id;
            return (
              <Pressable
                key={s.id}
                style={[
                  styles.serviceCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: isOpen ? colors.primary : colors.border,
                    borderWidth: isOpen ? 1.5 : 1,
                  },
                ]}
                onPress={() => setExpanded(isOpen ? null : s.id)}
              >
                <View style={styles.serviceRow}>
                  <View style={[styles.serviceIconWrap, { backgroundColor: isOpen ? colors.primary : colors.secondary }]}>
                    <Feather
                      name={s.icon as React.ComponentProps<typeof Feather>["name"]}
                      size={20}
                      color={isOpen ? "#fff" : colors.primary}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.serviceTitle, { color: colors.foreground }]}>{s.title}</Text>
                    <Text style={[styles.serviceDesc, { color: colors.mutedForeground }]}>{s.desc}</Text>
                  </View>
                  <Feather name={isOpen ? "chevron-up" : "chevron-down"} size={18} color={colors.mutedForeground} />
                </View>
                {isOpen && (
                  <View style={[styles.highlights, { borderTopColor: colors.border }]}>
                    {s.highlights.map((h) => (
                      <View key={h} style={styles.highlightRow}>
                        <Feather name="check" size={13} color={colors.primary} />
                        <Text style={[styles.highlightText, { color: colors.foreground }]}>{h}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 28, fontWeight: "800" as const, marginBottom: 4, fontFamily: "Inter_700Bold" },
  subheading: { fontSize: 14, marginBottom: 16, fontFamily: "Inter_400Regular" },
  amcCard: { borderRadius: 16, padding: 16, marginBottom: 4 },
  amcRow: { flexDirection: "row", alignItems: "flex-start", gap: 12, marginBottom: 12 },
  amcIconWrap: { width: 48, height: 48, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  amcTitle: { color: "#fff", fontSize: 16, fontWeight: "700" as const, marginBottom: 4, fontFamily: "Inter_700Bold" },
  amcDesc: { color: "rgba(255,255,255,0.75)", fontSize: 12, lineHeight: 18, fontFamily: "Inter_400Regular" },
  amcBenefits: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  amcBenefit: { flexDirection: "row", alignItems: "center", gap: 5 },
  amcBenefitText: { color: "rgba(255,255,255,0.85)", fontSize: 12, fontFamily: "Inter_400Regular" },
  errorBox: {
    marginTop: 32,
    borderRadius: 14,
    borderWidth: 1,
    padding: 24,
    alignItems: "center",
    gap: 10,
  },
  errorText: { fontSize: 15, fontFamily: "Inter_500Medium" },
  retryBtn: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 10, marginTop: 4 },
  retryText: { color: "#fff", fontWeight: "600" as const, fontFamily: "Inter_600SemiBold" },
  serviceCard: { borderRadius: 14, padding: 14, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2 },
  serviceRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  serviceIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  serviceTitle: { fontSize: 15, fontWeight: "600" as const, fontFamily: "Inter_600SemiBold" },
  serviceDesc: { fontSize: 12, marginTop: 2, fontFamily: "Inter_400Regular" },
  highlights: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, gap: 8 },
  highlightRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  highlightText: { fontSize: 13, fontFamily: "Inter_400Regular" },
});
