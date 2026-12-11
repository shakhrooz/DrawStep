
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function CategoryCard({
  id,
  title,
  subtitle,
  emoji,
  color,
}: {
  id: number;
  title: string;
  subtitle: string;
  emoji: string;
  color: string;
}) {
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
onPress={() => router.push({ pathname: "/categories", params: { id: String(id) } })}
      style={{
        backgroundColor: "#1E293B",
        borderRadius: 20,
        padding: 18,
        marginBottom: 14,
        borderLeftWidth: 5,
        borderLeftColor: color,
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      <View
        style={{
          width: 58,
          height: 58,
          borderRadius: 16,
          backgroundColor: color + "30",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ fontSize: 30 }}>{emoji}</Text>
      </View>

      <View style={{ flex: 1, marginLeft: 15 }}>
        <Text style={{ color: "white", fontSize: 20, fontWeight: "bold" }}>
          {title}
        </Text>
        <Text style={{ color: "#94A3B8", fontSize: 13, marginTop: 5 }}>
          {subtitle}
        </Text>
      </View>

      <Text style={{ color: "white", fontSize: 24 }}>›</Text>
    </TouchableOpacity>
  );
}
