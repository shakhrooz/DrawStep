
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import LessonCard from "../components/LessonCard";
import { categories } from "../data/categories";
import { lessons } from "../data/lessons";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const categoryId = Number(
    Array.isArray(id) ? id[0] : id
  );

  const category = categories.find(
    (item) => item.id === categoryId
  );

  if (!category) {
    return (
      <View style={{ flex: 1, padding: 20, backgroundColor: "#101827" }}>
        <Text style={{ color: "white" }}>
          Bo‘lim topilmadi.
        </Text>

        <Pressable onPress={() => router.back()}>
          <Text style={{ color: "white", marginTop: 20 }}>
            ‹ Orqaga
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#101827" }}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
    >
      <Pressable onPress={() => router.back()}>
        <Text style={{ color: "white", fontSize: 18 }}>
          ‹ Orqaga
        </Text>
      </Pressable>

      <Text style={{ fontSize: 40, marginTop: 30 }}>
        {category.emoji}
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 30,
          fontWeight: "bold",
          marginTop: 12,
        }}
      >
        {category.title}
      </Text>

      <Text style={{ color: "#94A3B8", marginTop: 8 }}>
        {category.subtitle}
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 22,
          fontWeight: "bold",
          marginTop: 30,
          marginBottom: 18,
        }}
      >
        Chizish darslari
      </Text>

      {category.id === 1 ? (
        lessons.map((item) => (
          <LessonCard
            key={item.id}
            id={item.id}
            title={item.title}
            level={item.level}
            image={item.image}
          />
        ))
      ) : (
        <View
          style={{
            backgroundColor: "#1E293B",
            padding: 20,
            borderRadius: 18,
          }}
        >
          <Text style={{ color: "#CBD5E1", fontSize: 16 }}>
            Bu bo‘lim darslari tez orada tayyorlanadi.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}
