import { LinearGradient } from 'expo-linear-gradient';
import { Search, Sparkles, Tag } from 'lucide-react-native';
import { useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../constants/colors';

const categories = [
  'Mode',
  'Maison',
  'Loisirs',
  'Électronique',
  'Enfants',
];

const listings = [
  {
    title: 'Pirogue artisanale',
    price: '42 000 XPF',
    location: 'Papeete',
    condition: 'Très bon état',
  },
  {
    title: 'Robe de soirée',
    price: '6 500 XPF',
    location: 'Moorea',
    condition: 'Comme neuve',
  },
];

export default function HomeScreen() {
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Ia ora na';
    if (hour < 18) return 'Ia ora na, bon après-midi';
    return 'Ia ora na, bonne soirée';
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.title}>Trouvez vos trésors locaux</Text>
          </View>
          <TouchableOpacity style={styles.alertButton}>
            <Sparkles color={colors.ocean} size={20} />
            <Text style={styles.alertButtonText}>Créer une alerte</Text>
          </TouchableOpacity>
        </View>

        <LinearGradient
          colors={[colors.lagoon, colors.ocean]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.searchCard}
        >
          <Text style={styles.searchTitle}>Que cherchez-vous aujourd'hui ?</Text>
          <View style={styles.searchBar}>
            <Search color={colors.slate} size={18} />
            <TextInput
              placeholder="Rechercher une annonce, un lieu..."
              placeholderTextColor={colors.slate}
              style={styles.searchInput}
            />
          </View>
          <View style={styles.searchActions}>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Rechercher</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Filtres</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Catégories populaires</Text>
            <TouchableOpacity>
              <Text style={styles.sectionAction}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.categoryRow}>
            {categories.map((category) => (
              <TouchableOpacity key={category} style={styles.categoryChip}>
                <Tag color={colors.ocean} size={14} />
                <Text style={styles.categoryText}>{category}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Annonces mises en avant</Text>
            <TouchableOpacity>
              <Text style={styles.sectionAction}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          {listings.map((listing) => (
            <View key={listing.title} style={styles.listingCard}>
              <View>
                <Text style={styles.listingTitle}>{listing.title}</Text>
                <Text style={styles.listingMeta}>{listing.location} · {listing.condition}</Text>
              </View>
              <Text style={styles.listingPrice}>{listing.price}</Text>
            </View>
          ))}
        </View>

        <View style={styles.helperCard}>
          <Text style={styles.helperTitle}>Vendez plus vite</Text>
          <Text style={styles.helperDescription}>
            Ajoutez 3 photos et proposez la livraison pour attirer plus d'acheteurs.
          </Text>
          <TouchableOpacity style={styles.helperButton}>
            <Text style={styles.helperButtonText}>Créer une annonce</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.mist,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
    gap: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
  },
  greeting: {
    color: colors.ocean,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.slate,
  },
  alertButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.white,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  alertButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.ocean,
  },
  searchCard: {
    borderRadius: 20,
    padding: 20,
    gap: 16,
  },
  searchTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.slate,
  },
  searchActions: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: colors.sand,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.slate,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.white,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
  section: {
    gap: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.slate,
  },
  sectionAction: {
    fontSize: 14,
    color: colors.ocean,
    fontWeight: '600',
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 6,
  },
  categoryText: {
    fontSize: 13,
    color: colors.slate,
    fontWeight: '600',
  },
  listingCard: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  listingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.slate,
  },
  listingMeta: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  listingPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ocean,
  },
  helperCard: {
    backgroundColor: colors.sand,
    borderRadius: 20,
    padding: 20,
    gap: 12,
  },
  helperTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.slate,
  },
  helperDescription: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  helperButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.ocean,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  helperButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
});
