import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Header } from '../components/Header';
import { WASH_PACKAGES, BANK_PARTNERS } from '../data/packages';
import { colors, fontSize, fontWeight, spacing, radius, shadow } from '../theme/colors';
import { WashPackageId, Booking, RootStackParamList } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00',
  '12:00', '13:00', '14:00', '15:00',
  '16:00', '17:00', '18:00', '19:00',
];

const VEHICLE_TYPES: Array<{ id: Booking['vehicleType']; label: string; icon: any }> = [
  { id: 'sedan', label: 'Sedan', icon: 'car-outline' },
  { id: 'suv', label: 'SUV', icon: 'car-sport-outline' },
  { id: 'hatchback', label: 'Hatch', icon: 'car-outline' },
  { id: 'bike', label: 'Bike', icon: 'bicycle-outline' },
];

const ADD_ONS = [
  { id: 'tire-shine', label: 'Tire Shine', price: 100, icon: 'ellipse-outline' },
  { id: 'air-freshener', label: 'Air Freshener', price: 80, icon: 'leaf-outline' },
  { id: 'engine-clean', label: 'Engine Cleaning', price: 300, icon: 'settings-outline' },
  { id: 'headlight', label: 'Headlight Polish', price: 200, icon: 'bulb-outline' },
];

const generateDates = (): Array<{ iso: string; label: string; day: string; date: number }> => {
  const dates: Array<{ iso: string; label: string; day: string; date: number }> = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push({
      iso: d.toISOString().split('T')[0],
      label: d.toLocaleString('default', { month: 'short' }),
      day: i === 0 ? 'Today' : i === 1 ? 'Tmrw' : days[d.getDay()],
      date: d.getDate(),
    });
  }
  return dates;
};

export const BookingScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { addBooking } = useApp();
  const [selectedPkg, setSelectedPkg] = useState<WashPackageId>('premium');
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0],
  );
  const [selectedTime, setSelectedTime] = useState<string>('10:00');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState<Booking['vehicleType']>('sedan');
  const [addOns, setAddOns] = useState<string[]>([]);
  const [useBank, setUseBank] = useState<string | null>(null);
  const [withPickDrop, setWithPickDrop] = useState(false);

  const dates = useMemo(() => generateDates(), []);
  const selectedPackage = WASH_PACKAGES.find((p) => p.id === selectedPkg)!;

  const basePrice = useBank && selectedPackage.bankPrice
    ? selectedPackage.bankPrice
    : selectedPackage.price;

  const addOnsTotal = addOns.reduce((sum, id) => {
    const a = ADD_ONS.find((x) => x.id === id);
    return sum + (a?.price ?? 0);
  }, 0);

  const pickDropFee = withPickDrop ? 200 : 0;
  const total = basePrice + addOnsTotal + pickDropFee;

  const toggleAddOn = (id: string) => {
    setAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleConfirm = () => {
    if (!vehicleNumber.trim()) {
      Alert.alert('Vehicle number required', 'Please enter your vehicle number.');
      return;
    }

    const booking: Booking = {
      id: `BKG-${Date.now()}`,
      packageId: selectedPkg,
      date: selectedDate,
      time: selectedTime,
      vehicleNumber: vehicleNumber.toUpperCase().trim(),
      vehicleType,
      addOns,
      totalPrice: total,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      withPickDrop,
    };
    addBooking(booking);
    navigation.navigate('Payment', {
      amount: total,
      description: `${selectedPackage.name} wash for ${vehicleNumber.toUpperCase()}`,
      packageId: selectedPkg,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header title="Book a Wash" subtitle="Choose your package" />
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Packages */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Select Package</Text>
          {WASH_PACKAGES.map((pkg) => {
            const active = selectedPkg === pkg.id;
            return (
              <TouchableOpacity
                key={pkg.id}
                activeOpacity={0.85}
                onPress={() => {
                  setSelectedPkg(pkg.id);
                  setUseBank(null);
                }}
                style={[styles.pkgItem, active && styles.pkgItemActive]}
              >
                <View
                  style={[
                    styles.pkgIcon,
                    { backgroundColor: active ? colors.primary + '20' : colors.surfaceAlt },
                  ]}
                >
                  <Ionicons
                    name={pkg.icon as any}
                    size={26}
                    color={active ? colors.primary : colors.textSecondary}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={[styles.pkgName, active && { color: colors.primary }]}>
                      {pkg.name}
                    </Text>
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
                  <Text style={styles.pkgDesc} numberOfLines={1}>
                    {pkg.description}
                  </Text>
                  <View style={styles.pkgMetaRow}>
                    <Text style={styles.pkgDuration}>
                      <Ionicons name="time-outline" size={11} /> {pkg.durationMinutes} min
                    </Text>
                    <Text style={styles.pkgFeatureCount}>
                      {pkg.features.length} features
                    </Text>
                  </View>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={[styles.pkgPrice, active && { color: colors.primary }]}>
                    NPR {pkg.price}
                  </Text>
                  {pkg.bankPrice && (
                    <Text style={styles.pkgBankPrice}>NPR {pkg.bankPrice}*</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Bank Offers */}
        {selectedPackage.bankPrice && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>2. Bank Offers (Optional)</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: spacing.lg }}
            >
              <TouchableOpacity
                onPress={() => setUseBank(null)}
                style={[
                  styles.bankChip,
                  useBank === null && styles.bankChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.bankChipText,
                    useBank === null && styles.bankChipTextActive,
                  ]}
                >
                  No Bank
                </Text>
              </TouchableOpacity>
              {BANK_PARTNERS.map((bank) => (
                <TouchableOpacity
                  key={bank.id}
                  onPress={() => setUseBank(bank.id)}
                  style={[
                    styles.bankChip,
                    useBank === bank.id && styles.bankChipActive,
                    { borderColor: bank.logoColor },
                  ]}
                >
                  <Text
                    style={[
                      styles.bankChipText,
                      useBank === bank.id && { color: bank.logoColor },
                    ]}
                  >
                    {bank.name} • {bank.discountLabel}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Date */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. Select Date</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: spacing.lg }}
          >
            {dates.map((d) => {
              const active = selectedDate === d.iso;
              return (
                <TouchableOpacity
                  key={d.iso}
                  onPress={() => setSelectedDate(d.iso)}
                  style={[styles.dateChip, active && styles.dateChipActive]}
                >
                  <Text
                    style={[styles.dateDay, active && { color: colors.white }]}
                  >
                    {d.day}
                  </Text>
                  <Text
                    style={[styles.dateNum, active && { color: colors.white }]}
                  >
                    {d.date}
                  </Text>
                  <Text
                    style={[styles.dateMonth, active && { color: colors.white }]}
                  >
                    {d.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Time */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Select Time</Text>
          <View style={styles.timeGrid}>
            {TIME_SLOTS.map((t) => {
              const active = selectedTime === t;
              return (
                <TouchableOpacity
                  key={t}
                  onPress={() => setSelectedTime(t)}
                  style={[styles.timeChip, active && styles.timeChipActive]}
                >
                  <Text
                    style={[styles.timeText, active && { color: colors.white }]}
                  >
                    {t}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Vehicle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5. Vehicle Details</Text>
          <Card style={styles.vehicleCard}>
            <Text style={styles.label}>Vehicle Type</Text>
            <View style={styles.vehicleTypeRow}>
              {VEHICLE_TYPES.map((v) => {
                const active = vehicleType === v.id;
                return (
                  <TouchableOpacity
                    key={v.id}
                    onPress={() => setVehicleType(v.id)}
                    style={[
                      styles.vehicleType,
                      active && styles.vehicleTypeActive,
                    ]}
                  >
                    <Ionicons
                      name={v.icon}
                      size={20}
                      color={active ? colors.white : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.vehicleTypeText,
                        active && { color: colors.white },
                      ]}
                    >
                      {v.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.label, { marginTop: spacing.md }]}>
              Vehicle Number Plate
            </Text>
            <TextInput
              placeholder="e.g. BA 12 PA 1234"
              placeholderTextColor={colors.textMuted}
              value={vehicleNumber}
              onChangeText={setVehicleNumber}
              autoCapitalize="characters"
              style={styles.input}
            />
          </Card>
        </View>

        {/* Add-ons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>6. Add-ons (Optional)</Text>
          {ADD_ONS.map((a) => {
            const active = addOns.includes(a.id);
            return (
              <TouchableOpacity
                key={a.id}
                onPress={() => toggleAddOn(a.id)}
                activeOpacity={0.8}
                style={[styles.addonItem, active && styles.addonItemActive]}
              >
                <View
                  style={[
                    styles.addonIcon,
                    { backgroundColor: active ? colors.primary + '15' : colors.surfaceAlt },
                  ]}
                >
                  <Ionicons
                    name={a.icon as any}
                    size={18}
                    color={active ? colors.primary : colors.textSecondary}
                  />
                </View>
                <Text style={[styles.addonLabel, active && { color: colors.primary }]}>
                  {a.label}
                </Text>
                <Text style={styles.addonPrice}>+ NPR {a.price}</Text>
                <Ionicons
                  name={active ? 'checkmark-circle' : 'add-circle-outline'}
                  size={22}
                  color={active ? colors.primary : colors.textMuted}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Pick & Drop */}
        <View style={styles.section}>
          <TouchableOpacity
            onPress={() => setWithPickDrop((v) => !v)}
            activeOpacity={0.85}
            style={[styles.pickDropToggle, withPickDrop && styles.pickDropToggleActive]}
          >
            <View style={styles.pickDropLeft}>
              <View
                style={[
                  styles.pickDropIcon,
                  { backgroundColor: withPickDrop ? colors.primary : colors.surfaceAlt },
                ]}
              >
                <Ionicons
                  name="car-sport"
                  size={22}
                  color={withPickDrop ? colors.white : colors.textSecondary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.pickDropTitle}>Add Pick & Drop</Text>
                <Text style={styles.pickDropDesc}>
                  We pick up your car and drop it back after the wash
                </Text>
              </View>
            </View>
            <Text style={styles.pickDropPrice}>+ NPR 200</Text>
          </TouchableOpacity>
        </View>

        {/* Spacer for footer */}
        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Sticky footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Total</Text>
          <Text style={styles.footerPrice}>NPR {total.toLocaleString()}</Text>
          {useBank && selectedPackage.bankPrice && (
            <Text style={styles.footerSaved}>
              You save NPR {selectedPackage.price - selectedPackage.bankPrice}
            </Text>
          )}
        </View>
        <Button
          title="Continue"
          iconRight="arrow-forward"
          onPress={handleConfirm}
          style={{ paddingHorizontal: spacing.xl }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  section: { marginTop: spacing.lg },
  sectionTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  pkgItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadow.sm,
  },
  pkgItemActive: {
    borderColor: colors.primary,
  },
  pkgIcon: {
    width: 50,
    height: 50,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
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
  pkgMetaRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  pkgDuration: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginRight: spacing.md,
  },
  pkgFeatureCount: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
  pkgPrice: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  pkgBankPrice: {
    fontSize: fontSize.xs,
    color: colors.success,
    marginTop: 2,
    fontWeight: fontWeight.semibold,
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
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  bankChipText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
  },
  bankChipTextActive: {
    color: colors.primary,
    fontWeight: fontWeight.semibold,
  },
  dateChip: {
    width: 64,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    marginRight: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  dateChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dateDay: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
  },
  dateNum: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginTop: 2,
  },
  dateMonth: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
  },
  timeChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    margin: 4,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  timeChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeText: {
    fontSize: fontSize.sm,
    color: colors.text,
    fontWeight: fontWeight.medium,
  },
  vehicleCard: {
    marginHorizontal: spacing.lg,
  },
  label: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.sm,
  },
  vehicleTypeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  vehicleType: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginHorizontal: 2,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  vehicleTypeActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  vehicleTypeText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 4,
    fontWeight: fontWeight.medium,
  },
  input: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: fontWeight.semibold,
    letterSpacing: 1,
  },
  addonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  addonItemActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '05',
  },
  addonIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  addonLabel: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.text,
    fontWeight: fontWeight.medium,
  },
  addonPrice: {
    fontSize: fontSize.sm,
    color: colors.success,
    fontWeight: fontWeight.bold,
    marginRight: spacing.sm,
  },
  pickDropToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  pickDropToggleActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '05',
  },
  pickDropLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  pickDropIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  pickDropTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  pickDropDesc: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  pickDropPrice: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.success,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    ...shadow.lg,
  },
  footerLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  footerPrice: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.primary,
  },
  footerSaved: {
    fontSize: fontSize.xs,
    color: colors.success,
    fontWeight: fontWeight.semibold,
  },
});


