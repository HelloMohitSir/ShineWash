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
import { useApp } from '../context/AppContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Header } from '../components/Header';
import { colors, fontSize, fontWeight, spacing, radius, shadow } from '../theme/colors';
import { PickDropRequest } from '../types';

const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00',
  '12:00', '13:00', '14:00', '15:00',
  '16:00', '17:00', '18:00', '19:00',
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

const STATUS_META: Record<PickDropRequest['status'], { color: string; label: string; icon: any }> = {
  scheduled: { color: colors.info, label: 'Scheduled', icon: 'calendar-outline' },
  'on-the-way': { color: colors.warning, label: 'Driver en route', icon: 'car-outline' },
  picked: { color: colors.primary, label: 'Vehicle picked', icon: 'car-sport-outline' },
  delivered: { color: colors.success, label: 'Delivered', icon: 'checkmark-circle-outline' },
};

export const PickDropScreen: React.FC = () => {
  const { addPickDropRequest, pickDropRequests } = useApp();
  const [pickupAddress, setPickupAddress] = useState('');
  const [dropAddress, setDropAddress] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0],
  );
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [distance, setDistance] = useState(3); // km

  const dates = useMemo(() => generateDates(), []);
  const fee = distance <= 5 ? 0 : 100 + (distance - 5) * 100;

  const handleSchedule = () => {
    if (!pickupAddress.trim() || !vehicleNumber.trim()) {
      Alert.alert('Missing info', 'Please fill pickup address and vehicle number.');
      return;
    }
    const req: PickDropRequest = {
      id: `PD-${Date.now()}`,
      pickupAddress: pickupAddress.trim(),
      dropAddress: dropAddress.trim() || pickupAddress.trim(),
      pickupTime: `${selectedDate} ${selectedTime}`,
      vehicleNumber: vehicleNumber.toUpperCase().trim(),
      status: 'scheduled',
      fee,
    };
    addPickDropRequest(req);
    Alert.alert(
      'Pick & Drop Scheduled! 🚗',
      `Your pickup is booked for ${selectedDate} at ${selectedTime}.\n\nDriver will arrive 15 mins before.`,
      [{ text: 'Got it' }],
    );
    setPickupAddress('');
    setDropAddress('');
    setVehicleNumber('');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header title="Pick & Drop" subtitle="We come to you" />
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Hero info */}
        <View style={styles.heroInfo}>
          <View style={styles.heroIcon}>
            <Ionicons name="car-sport" size={32} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroTitle}>Free pickup within 5 km</Text>
            <Text style={styles.heroDesc}>
              NPR 100/km beyond 5 km. Available 8 AM to 7 PM.
            </Text>
          </View>
        </View>

        {/* Form */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Schedule a Pickup</Text>
          <Card style={styles.formCard}>
            <Text style={styles.label}>Pickup Address *</Text>
            <View style={styles.inputRow}>
              <Ionicons name="location" size={18} color={colors.success} />
              <TextInput
                style={styles.input}
                placeholder="House no, street, area"
                placeholderTextColor={colors.textMuted}
                value={pickupAddress}
                onChangeText={setPickupAddress}
              />
            </View>

            <Text style={[styles.label, { marginTop: spacing.md }]}>
              Drop Address (optional)
            </Text>
            <View style={styles.inputRow}>
              <Ionicons name="location-outline" size={18} color={colors.error} />
              <TextInput
                style={styles.input}
                placeholder="Same as pickup if empty"
                placeholderTextColor={colors.textMuted}
                value={dropAddress}
                onChangeText={setDropAddress}
              />
            </View>

            <Text style={[styles.label, { marginTop: spacing.md }]}>
              Vehicle Number *
            </Text>
            <View style={styles.inputRow}>
              <Ionicons name="car-outline" size={18} color={colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="BA 12 PA 1234"
                placeholderTextColor={colors.textMuted}
                value={vehicleNumber}
                onChangeText={setVehicleNumber}
                autoCapitalize="characters"
              />
            </View>
          </Card>
        </View>

        {/* Distance selector */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Approx. Distance</Text>
          <Card style={styles.formCard}>
            <View style={styles.distanceRow}>
              <TouchableOpacity
                onPress={() => setDistance((d) => Math.max(1, d - 1))}
                style={styles.distBtn}
              >
                <Ionicons name="remove" size={20} color={colors.primary} />
              </TouchableOpacity>
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={styles.distValue}>{distance} km</Text>
                <Text style={styles.distLabel}>
                  {distance <= 5 ? '🎉 Free pickup' : `Fee: NPR ${fee}`}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setDistance((d) => Math.min(20, d + 1))}
                style={styles.distBtn}
              >
                <Ionicons name="add" size={20} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </Card>
        </View>

        {/* Date & Time */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pickup Date</Text>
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
                  <Text style={[styles.dateDay, active && { color: colors.white }]}>
                    {d.day}
                  </Text>
                  <Text style={[styles.dateNum, active && { color: colors.white }]}>
                    {d.date}
                  </Text>
                  <Text style={[styles.dateMonth, active && { color: colors.white }]}>
                    {d.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pickup Time</Text>
          <View style={styles.timeGrid}>
            {TIME_SLOTS.map((t) => {
              const active = selectedTime === t;
              return (
                <TouchableOpacity
                  key={t}
                  onPress={() => setSelectedTime(t)}
                  style={[styles.timeChip, active && styles.timeChipActive]}
                >
                  <Text style={[styles.timeText, active && { color: colors.white }]}>
                    {t}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Active / past requests */}
        {pickDropRequests.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Pickup Requests</Text>
            {pickDropRequests.map((req) => {
              const meta = STATUS_META[req.status];
              return (
                <Card key={req.id} style={styles.reqCard} variant="elevated">
                  <View style={styles.reqHeader}>
                    <View style={styles.reqHeaderLeft}>
                      <Ionicons name={meta.icon} size={18} color={meta.color} />
                      <Text style={[styles.reqStatus, { color: meta.color }]}>
                        {meta.label}
                      </Text>
                    </View>
                    <Badge
                      label={req.fee === 0 ? 'FREE' : `NPR ${req.fee}`}
                      color={req.fee === 0 ? colors.success : colors.primary}
                      small
                    />
                  </View>
                  <Text style={styles.reqVehicle}>{req.vehicleNumber}</Text>
                  <View style={styles.reqRow}>
                    <Ionicons name="location" size={14} color={colors.success} />
                    <Text style={styles.reqAddr} numberOfLines={1}>
                      {req.pickupAddress}
                    </Text>
                  </View>
                  <View style={styles.reqRow}>
                    <Ionicons name="location-outline" size={14} color={colors.error} />
                    <Text style={styles.reqAddr} numberOfLines={1}>
                      {req.dropAddress}
                    </Text>
                  </View>
                  <Text style={styles.reqTime}>
                    <Ionicons name="time-outline" size={12} /> {req.pickupTime}
                  </Text>
                </Card>
              );
            })}
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Pickup Fee</Text>
          <Text style={[styles.footerPrice, { color: fee === 0 ? colors.success : colors.primary }]}>
            {fee === 0 ? 'FREE' : `NPR ${fee}`}
          </Text>
        </View>
        <Button
          title="Schedule Pickup"
          icon="car-sport"
          onPress={handleSchedule}
          style={{ paddingHorizontal: spacing.lg }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  heroInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary + '12',
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  heroTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  heroDesc: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  section: { marginTop: spacing.lg },
  sectionTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  formCard: { marginHorizontal: spacing.lg },
  label: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.sm,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    fontSize: fontSize.md,
    color: colors.text,
  },
  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  distValue: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  distLabel: {
    fontSize: fontSize.sm,
    color: colors.success,
    marginTop: 4,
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
  reqCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  reqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  reqHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reqStatus: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    marginLeft: 6,
  },
  reqVehicle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  reqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  reqAddr: {
    flex: 1,
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginLeft: 6,
  },
  reqTime: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: spacing.sm,
    fontWeight: fontWeight.medium,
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
  },
});
