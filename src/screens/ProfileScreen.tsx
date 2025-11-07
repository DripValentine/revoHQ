import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { colors, spacing, typography, borderRadius } from '../theme/colors';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export const ProfileScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <LinearGradient
        colors={colors.gradientPrimary}
        style={styles.header}
      >
        <View style={styles.profileContainer}>
          <View style={styles.avatarContainer}>
            <Image
              source={require('../../assets/logo.png')}
              style={styles.avatar}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.profileName}>revoHQ User</Text>
          <Text style={styles.profileEmail}>user@revohq.com</Text>
          <Text style={styles.profileStatus}>Premium Member</Text>
        </View>
      </LinearGradient>

      {/* Profile Content */}
      <View style={styles.content}>
        {/* Account Information */}
        <Text style={styles.sectionTitle}>Account Information</Text>
        <Card>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Member Since</Text>
            <Text style={styles.infoValue}>January 2024</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Account Type</Text>
            <Text style={styles.infoValue}>Premium</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Storage Used</Text>
            <Text style={styles.infoValue}>2.4 GB / 10 GB</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>API Calls</Text>
            <Text style={styles.infoValue}>8,234 / 10,000</Text>
          </View>
        </Card>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionItem}>
            <View style={styles.actionIcon}>
              <Text style={styles.iconText}>👤</Text>
            </View>
            <Text style={styles.actionText}>Edit Profile</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionItem}>
            <View style={styles.actionIcon}>
              <Text style={styles.iconText}>🔔</Text>
            </View>
            <Text style={styles.actionText}>Notifications</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionItem}>
            <View style={styles.actionIcon}>
              <Text style={styles.iconText}>🔐</Text>
            </View>
            <Text style={styles.actionText}>Security</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionItem}>
            <View style={styles.actionIcon}>
              <Text style={styles.iconText}>📊</Text>
            </View>
            <Text style={styles.actionText}>Analytics</Text>
          </TouchableOpacity>
        </View>

        {/* Subscription Status */}
        <Text style={styles.sectionTitle}>Subscription</Text>
        <Card>
          <View style={styles.subscriptionContainer}>
            <View style={styles.subscriptionHeader}>
              <Text style={styles.subscriptionType}>Premium Plan</Text>
              <Text style={styles.subscriptionStatus}>Active</Text>
            </View>
            <Text style={styles.subscriptionDescription}>
              Unlimited projects, priority support, and advanced features
            </Text>
            <View style={styles.subscriptionFeatures}>
              <Text style={styles.featureItem}>✓ Unlimited Projects</Text>
              <Text style={styles.featureItem}>✓ Priority Support</Text>
              <Text style={styles.featureItem}>✓ Advanced Analytics</Text>
              <Text style={styles.featureItem}>✓ Custom Integrations</Text>
            </View>
            <Button
              title="Manage Subscription"
              onPress={() => console.log('Manage subscription')}
              variant="outline"
              size="medium"
              style={styles.manageButton}
            />
          </View>
        </Card>

        {/* Danger Zone */}
        <Text style={styles.sectionTitle}>Account Management</Text>
        <Card>
          <Button
            title="Sign Out"
            onPress={() => console.log('Sign out')}
            variant="outline"
            size="medium"
            style={styles.dangerButton}
          />
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  profileContainer: {
    alignItems: 'center',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  avatar: {
    width: 60,
    height: 60,
  },
  profileName: {
    ...typography.h2,
    color: colors.textLight,
    marginBottom: spacing.xs,
  },
  profileEmail: {
    ...typography.body,
    color: colors.textLight,
    opacity: 0.8,
    marginBottom: spacing.sm,
  },
  profileStatus: {
    ...typography.caption,
    color: colors.textLight,
    backgroundColor: colors.success,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.round,
  },
  content: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  infoValue: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionItem: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  iconText: {
    fontSize: 24,
  },
  actionText: {
    ...typography.body,
    color: colors.text,
    textAlign: 'center',
  },
  subscriptionContainer: {
    alignItems: 'center',
  },
  subscriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: spacing.md,
  },
  subscriptionType: {
    ...typography.h3,
    color: colors.text,
  },
  subscriptionStatus: {
    ...typography.caption,
    color: colors.success,
    backgroundColor: colors.success + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  subscriptionDescription: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
    lineHeight: 22,
  },
  subscriptionFeatures: {
    width: '100%',
    marginBottom: spacing.lg,
  },
  featureItem: {
    ...typography.body,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  manageButton: {
    width: '100%',
  },
  dangerButton: {
    width: '100%',
    borderColor: colors.error,
  },
});