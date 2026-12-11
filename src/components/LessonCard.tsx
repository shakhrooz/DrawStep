
import { useRouter } from "expo-router";
import {
  Image,
  Text,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from "react-native";

export default function LessonCard({
  id,
  title,
  level,
  image,
}: {
  id: number;
  title: string;
  level: string;
  image: ImageSourcePropType;
}) {
  const router = useRouter();

  const levelColor =
    level === "Oson"
      ? "#4ADE80"
      : level === "O‘rta"
      ? "#FBBF24"
      : "#F87171";

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => router.push(`/lsson?id=${id}`)}
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1E293B",
        padding: 14,
        marginBottom: 16,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: "#334155",
        minHeight: 135,
      }}
    >
      <View
        style={{
          width: 112,
          height: 112,
          backgroundColor: "#F8F6FF",
          borderRadius: 17,
          overflow: "hidden",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          source={image}
          resizeMode="contain"
          style={{ width: "100%", height: "100%" }}
        />
      </View>

      <View style={{ flex: 1, marginLeft: 16 }}>
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 19,
            fontWeight: "bold",
          }}
        >
          {title}
        </Text>

        <View
          style={{
            backgroundColor: "#334155",
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 20,
            alignSelf: "flex-start",
            marginTop: 12,
          }}
        >
          <Text style={{ color: levelColor, fontSize: 13, fontWeight: "bold" }}>
            {level} daraja
          </Text>
        </View>

        <Text style={{ color: "#94A3B8", fontSize: 13, marginTop: 10 }}>
          Boshlash  →
        </Text>
      </View>
    </TouchableOpacity>
  );
}
