import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { colors, spacing, typography } from '../theme/colors';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

const { width } = Dimensions.get('window');

export const HomeScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with gradient background */}
      <LinearGradient
        colors={colors.gradientPrimary}
        style={styles.header}
      >
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.tagline}>Revolutionary HQ Solutions</Text>
        </View>
      </LinearGradient>

      {/* Welcome Section */}
      <View style={styles.content}>
        <Card margin={spacing.md}>
          <Text style={styles.sectionTitle}>Welcome to revoHQ</Text>
          <Text style={styles.description}>
            Experience the next generation of mobile solutions with our cutting-edge platform. 
            Built for innovation, designed for excellence.
          </Text>
        </Card>

        {/* Features Grid */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          
          <View style={styles.featuresGrid}>
            <Card style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.iconText}>🚀</Text>
              </View>
              <Text style={styles.featureTitle}>Fast Performance</Text>
              <Text style={styles.featureDescription}>Lightning quick responses and smooth interactions</Text>
            </Card>

            <Card style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.iconText}>🔒</Text>
              </View>
              <Text style={styles.featureTitle}>Secure</Text>
              <Text style={styles.featureDescription}>Enterprise-grade security for your data</Text>
            </Card>

            <Card style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.iconText}>📱</Text>
              </View>
              <Text style={styles.featureTitle}>Mobile First</Text>
              <Text style={styles.featureDescription}>Optimized for mobile experiences</Text>
            </Card>

            <Card style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.iconText}>🎨</Text>
              </View>
              <Text style={styles.featureTitle}>Beautiful Design</Text>
              <Text style={styles.featureDescription}>Modern, intuitive user interface</Text>
            </Card>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <Button
            title="Get Started"
            onPress={() => console.log('Get Started pressed')}
            size="large"
            style={styles.actionButton}
          />
          <Button
            title="Learn More"
            onPress={() => console.log('Learn More pressed')}
            variant="outline"
            size="large"
            style={styles.actionButton}
          />
        </View>

        {/* Stats Section */}
        <Card margin={spacing.md}>
          <Text style={styles.sectionTitle}>Why Choose revoHQ?</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>99.9%</Text>
              <Text style={styles.statLabel}>Uptime</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>24/7</Text>
              <Text style={styles.statLabel}>Support</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>1M+</Text>
              <Text style={styles.statLabel}>Users</Text>
            </View>
          </View>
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
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.md,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: width * 0.6,
    height: 80,
    marginBottom: spacing.md,
  },
  tagline: {
    ...typography.body,
    color: colors.textLight,
    textAlign: 'center',
    fontSize: 16,
  },
  content: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  featuresSection: {
    marginTop: spacing.lg,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: (width - spacing.md * 3) / 2,
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  featureIcon: {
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
  featureTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  featureDescription: {
    ...typography.body,
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  actionSection: {
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  actionButton: {
    marginBottom: spacing.md,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.md,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    ...typography.h2,
    color: colors.primary,
    fontWeight: 'bold',
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});