
import { ScrollView, Text, View } from "react-native";
import CategoryCard from "../../components/CategoryCard";
import { categories } from "../../data/categories";
import { colors } from "../../styles/colors";

export default function Home() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ marginTop: 25, marginBottom: 25 }}>
        <Text style={{ color: "#A78BFA", fontSize: 15, fontWeight: "600" }}>
          IJOD OLAMIGA XUSH KELIBSAN
        </Text>

        <Text
          style={{
            color: "white",
            fontSize: 36,
            fontWeight: "bold",
            marginTop: 8,
          }}
        >
          DrawStep ✏️
        </Text>

        <Text style={{ color: "#CBD5E1", fontSize: 16, marginTop: 10 }}>
          Har bir buyuk rasm kichik qadamlardan boshlanadi.
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#312E81",
          padding: 20,
          borderRadius: 22,
          marginBottom: 28,
        }}
      >
        <Text style={{ color: "#C4B5FD", fontSize: 14 }}>
          BUGUNGI MAQSAD
        </Text>

        <Text
          style={{
            color: "white",
            fontSize: 23,
            fontWeight: "bold",
            marginTop: 8,
          }}
        >
          Birinchi rasmingni chiz!
        </Text>
      </View>

      <Text
        style={{
          color: "white",
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 18,
        }}
      >
        Chizish bo‘limlari
      </Text>

      {categories.map((item) => (
        <CategoryCard
          key={item.id}
          id={item.id}
          title={item.title}
          subtitle={item.subtitle}
          emoji={item.emoji}
          color={item.color}
        />
      ))}
    </ScrollView>
  );
}
