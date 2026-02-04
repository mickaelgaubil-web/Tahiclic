import { FlatList, ImageBackground, ScrollView, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import { colors } from "../../constants/colors";

const premiumListings = [
  {
    id: "premium-1",
    title: "Villa lagonée",
    location: "Punaauia",
    price: "18 000 000 XPF",
    tag: "Ultra luxe",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "premium-2",
    title: "Bungalow plage",
    location: "Moorea",
    price: "9 500 000 XPF",
    tag: "Vue mer",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "premium-3",
    title: "Bateau excursion",
    location: "Tahiti",
    price: "6 200 000 XPF",
    tag: "Expérience",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "premium-4",
    title: "Surf trip",
    location: "Teahupo'o",
    price: "1 200 000 XPF",
    tag: "Aventure",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
];

const favoriteListings = [
  {
    id: "fav-1",
    title: "Bijoux perles",
    location: "Papeete",
    price: "120 000 XPF",
    tag: "Coup de cœur",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fav-2",
    title: "Scooter urbain",
    location: "Faa'a",
    price: "320 000 XPF",
    tag: "Pratique",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fav-3",
    title: "Artisanat local",
    location: "Mahina",
    price: "45 000 XPF",
    tag: "Authentique",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fav-4",
    title: "Planches SUP",
    location: "Arue",
    price: "210 000 XPF",
    tag: "Sport",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
];

const ListingCard = ({
  title,
  location,
  price,
  image,
  tag,
  variant = "premium",
}: {
  title: string;
  location: string;
  price: string;
  image: string;
  tag: string;
  variant?: "premium" | "favorite";
}) => (
  <View style={[styles.card, variant === "favorite" && styles.cardCompact]}>
    <ImageBackground source={{ uri: image }} style={styles.cardImage}>
      <LinearGradient colors={["rgba(0,0,0,0.6)", "transparent"]} style={styles.cardGradient} />
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{tag}</Text>
      </View>
    </ImageBackground>
    <View style={styles.cardContent}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardLocation}>{location}</Text>
      <Text style={styles.cardPrice}>{price}</Text>
    </View>
  </View>
);

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
        }}
        style={styles.hero}
        imageStyle={styles.heroImage}
      >
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Fenua Market</Text>
          <Text style={styles.heroSubtitle}>
            Découvrez les meilleures annonces premium et gardez vos favoris sous les yeux.
          </Text>
          <View style={styles.heroChips}>
            <View style={styles.heroChip}>
              <Text style={styles.heroChipText}>+200 annonces</Text>
            </View>
            <View style={styles.heroChip}>
              <Text style={styles.heroChipText}>Premium vérifiées</Text>
            </View>
          </View>
        </View>
      </ImageBackground>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Annonces premium</Text>
          <Text style={styles.sectionHint}>Glissez pour explorer</Text>
        </View>
        <FlatList
          data={premiumListings}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.sliderContent}
          renderItem={({ item }) => (
            <ListingCard
              title={item.title}
              location={item.location}
              price={item.price}
              image={item.image}
              tag={item.tag}
            />
          )}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Vos favoris</Text>
          <Text style={styles.sectionHint}>Glissez pour revoir</Text>
        </View>
        <FlatList
          data={favoriteListings}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.sliderContent}
          renderItem={({ item }) => (
            <ListingCard
              title={item.title}
              location={item.location}
              price={item.price}
              image={item.image}
              tag={item.tag}
              variant="favorite"
            />
          )}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    height: 220,
    margin: 16,
    justifyContent: "flex-end",
  },
  heroImage: {
    borderRadius: 20,
  },
  heroOverlay: {
    backgroundColor: "rgba(14, 124, 134, 0.65)",
    borderRadius: 20,
    padding: 20,
  },
  heroChips: {
    marginTop: 14,
    flexDirection: "row",
    gap: 8,
  },
  heroChip: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  heroChipText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: "600",
  },
  heroTitle: {
    fontSize: 24,
    color: colors.surface,
    fontWeight: "700",
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    color: colors.surface,
    lineHeight: 20,
  },
  section: {
    marginBottom: 16,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  sectionHint: {
    fontSize: 12,
    color: colors.muted,
  },
  sliderContent: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  card: {
    width: 220,
    borderRadius: 16,
    backgroundColor: colors.surface,
    marginRight: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardCompact: {
    width: 190,
  },
  cardImage: {
    width: "100%",
    height: 120,
    justifyContent: "flex-start",
  },
  cardGradient: {
    height: "100%",
    width: "100%",
    position: "absolute",
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.85)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    margin: 10,
  },
  badgeText: {
    color: colors.primaryDark,
    fontSize: 11,
    fontWeight: "700",
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  cardLocation: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 4,
  },
  cardPrice: {
    fontSize: 13,
    color: colors.primaryDark,
    marginTop: 6,
    fontWeight: "600",
  },
});
