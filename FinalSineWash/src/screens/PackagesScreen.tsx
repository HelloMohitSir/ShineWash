import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Header } from '../components/Header';
import { WASH_PACKAGES, BANK_PARTNERS } from '../data/packages';
import { colors, fontSize, fontWeight, spacing, radius, shadow } from '../theme/colors';
import { useNavigation } from '@react-navigation/native';

export const PackagesScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [activeBank, setActiveBank] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header title="Packages & Pricing" subtitle="Bank offers & features" />
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xxl }}
      >
        {/* Bank filter */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.md }}>
          <Text style={styles.sectionTitle}>Filter by Bank</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            <TouchableOpacity
              onPress={() => setActiveBank(null)}
              style={[
                styles.bankChip,
                activeBank === null && styles.bankChipActive,
              ]}
            >
              <Text
                style={[
                  styles.bankChipText,
                  activeBank === null && styles.bankChipTextActive,
                ]}
              >
                All Banks
              </Text>
            </TouchableOpacity>
            {BANK_PARTNERS.map((bank) => (
              <TouchableOpacity
                key={bank.id}
                onPress={() => setActiveBank(bank.id)}
                style={[
                  styles.bankChip,
                  activeBank === bank.id && {
                    backgroundColor: bank.logoColor,
                    borderColor: bank.logoColor,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.bankChipText,
                    activeBank === bank.id && { color: colors.white },
                  ]}
                >
                  {bank.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Packages */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Wash Packages</Text>
          {WASH_PACKAGES.map((pkg) => {
            const showBankPrice = !!(activeBank && pkg.bankPrice);
            const displayPrice = showBankPrice ? pkg.bankPrice : pkg.price;
            const priceStyle = showBankPrice
              ? {
                  ...styles.pkgPrice,
                  textDecorationLine: 'line-through' as const,
                  color: colors.textMuted,
                  fontSize: fontSize.sm,
                }
              : styles.pkgPrice;
            return (
              <Card key={pkg.id} style={styles.pkgCard} variant="elevated">
                <View style={styles.pkgHeader}>
                  <View
                    style={[styles.pkgIcon, { backgroundColor: colors.primary + '15' }]}
                  >
                    <Ionicons
                      name={pkg.icon as any}
                      size={32}
                      color={colors.primary}
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: spacing.md }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={styles.pkgName}>{pkg.name}</Text>
                      {pkg.popular && (
                        <Badge
                          label="POPULAR"
                          small
                          icon="flame"
                          color={colors.accent}
                          style={{ marginLeft: spacing.sm }}
                        />
                      )}
                    </View>
                    <Text style={styles.pkgDesc}>{pkg.description}</Text>
                    <View style={styles.pkgMeta}>
                      <Ionicons name="time-outline" size={12} color={colors.textMuted} />
                      <Text style={styles.pkgMetaText}>
                        {pkg.durationMinutes} mins
                      </Text>
                    </View>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={priceStyle}>
                      NPR {pkg.price}
                    </Text>
                    {showBankPrice && pkg.bankPrice && (
                      <Text style={styles.pkgBankPrice}>NPR {pkg.bankPrice}</Text>
                    )}
                  </View>
                </View>

                <View style={styles.featureList}>
                  {pkg.features.map((f) => (
                    <View key={f} style={styles.featureRow}>
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color={colors.success}
                      />
                      <Text style={styles.featureText}>{f}</Text>
                    </View>
                  ))}
                </View>

                <Button
                  title={`Book for NPR ${displayPrice}`}
                  icon="calendar"
                  variant={pkg.popular ? 'primary' : 'outline'}
                  fullWidth
                  onPress={() => navigation.navigate('MainTabs', { screen: 'Booking' })}
                  style={{ marginTop: spacing.md }}
                />
              </Card>
            );
          })}
        </View>

        {/* Bank detail cards */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Bank Partner Offers</Text>
          {BANK_PARTNERS.map((bank) => (
            <Card key={bank.id} style={styles.bankCard} variant="elevated">
              <View
                style={[styles.bankLogoBig, { backgroundColor: bank.logoColor }]}
              >
                <Text style={styles.bankLogoText}>
                  {bank.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                </Text>
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.bankName}>{bank.name}</Text>
                <Text style={styles.bankDesc}>{bank.description}</Text>
                <View style={styles.bankPerks}>
                  {bank.perks.map((p) => (
                    <View key={p} style={styles.bankPerkRow}>
                      <Ionicons
                        name="checkmark-circle"
                        size={14}
                        color={bank.logoColor}
                      />
                      <Text style={styles.bankPerkText}>{p}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <Badge label={bank.discountLabel} color={bank.logoColor} small />
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  sectionTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  bankChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginRight: spacing.sm,
    backgroundColor: colors.surface,
  },
  bankChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  bankChipText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    fontWeight: fontWeight.semibold,
  },
  bankChipTextActive: { color: colors.white },
  pkgCard: {
    marginBottom: spacing.md,
    padding: spacing.lg,
  },
  pkgHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  pkgIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pkgName: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  pkgDesc: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  pkgMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  pkgMetaText: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginLeft: 4,
  },
  pkgPrice: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.primary,
  },
  pkgBankPrice: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.success,
    marginTop: 2,
  },
  featureList: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  featureText: {
    fontSize: fontSize.sm,
    color: colors.text,
    marginLeft: 6,
  },
  bankCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
    padding: spacing.lg,
  },
  bankLogoBig: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankLogoText: {
    color: colors.white,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  bankName: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  bankDesc: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  bankPerks: { marginTop: spacing.sm },
  bankPerkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  bankPerkText: {
    fontSize: fontSize.xs,
    color: colors.text,
    marginLeft: 4,
  },
});
