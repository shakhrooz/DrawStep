
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ImageBackground,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

const apps = [
  { name: "FaceTime", icon: "videocam", colors: ["#72E89A", "#13A957"], iconColor: "#FFFFFF" },
  { name: "Calendar", icon: "calendar", colors: ["#FFFFFF", "#DCE5F5"], iconColor: "#E83C55" },
  { name: "Photos", icon: "aperture", colors: ["#FFF7D6", "#F7A9CE", "#A5B9FF"], iconColor: "#F08A29" },
  { name: "Camera", icon: "camera", colors: ["#DCE5EF", "#8293A9"], iconColor: "#26374D" },
  { name: "Weather", icon: "partly-sunny", colors: ["#75D8FF", "#2789E8"], iconColor: "#FFFFFF" },
  { name: "Settings", icon: "settings", colors: ["#D9E2EF", "#788BA6"], iconColor: "#FFFFFF" },
  { name: "Safari", icon: "compass", colors: ["#E6F7FF", "#82CFFF"], iconColor: "#087EDB" },
];

export default function IPhoneScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  const scale = Math.min((width - 24) / 390, (height - 24) / 844, 1);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#DDE5F0",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          width: 390 * scale,
          height: 844 * scale,
          backgroundColor: "#090B12",
          borderRadius: 52 * scale,
          padding: 8 * scale,
          overflow: "hidden",
          elevation: 18,
        }}
      >
        <ImageBackground
          source={require("../../assets/images/iphone-wallpaper.png")}
          resizeMode="cover"
          style={{
            flex: 1,
            borderRadius: 44 * scale,
            overflow: "hidden",
            paddingHorizontal: 20 * scale,
          }}
        >
          {/* Status bar */}
          <View
            style={{
              height: 52 * scale,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: 8 * scale,
            }}
          >
            <Text style={{ color: "white", fontSize: 14 * scale, fontWeight: "bold" }}>
              9:41
            </Text>

            <View
              style={{
                position: "absolute",
                top: 8 * scale,
                left: "50%",
                marginLeft: -58 * scale,
                width: 116 * scale,
                height: 30 * scale,
                borderRadius: 20 * scale,
                backgroundColor: "#030407",
              }}
            />

            <View style={{ flexDirection: "row", gap: 5 * scale }}>
              <Ionicons name="cellular" size={15 * scale} color="white" />
              <Ionicons name="wifi" size={15 * scale} color="white" />
              <Ionicons name="battery-full" size={18 * scale} color="white" />
            </View>
          </View>

          {/* Clock */}
          <Text
            style={{
              color: "white",
              fontSize: 43 * scale,
              fontWeight: "bold",
              marginTop: 25 * scale,
            }}
          >
            9:41
          </Text>

          <Text
            style={{
              color: "#D9E9FF",
              fontSize: 15 * scale,
              marginTop: 3 * scale,
            }}
          >
            Friday, December 11
          </Text>

          {/* App icons */}
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
              marginTop: 36 * scale,
            }}
          >
            {apps.map((app) => (
              <View
                key={app.name}
                style={{
                  width: "23%",
                  alignItems: "center",
                  marginBottom: 26 * scale,
                }}
              >
                <LinearGradient
                  colors={app.colors as [string, string, ...string[]]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    width: 59 * scale,
                    height: 59 * scale,
                    borderRadius: 17 * scale,
                    alignItems: "center",
                    justifyContent: "center",
                    borderWidth: 1,
                    borderColor: "#FFFFFF90",
                    elevation: 7,
                    overflow: "hidden",
                  }}
                >
                  <View
                    style={{
                      position: "absolute",
                      top: 2 * scale,
                      left: 7 * scale,
                      width: 43 * scale,
                      height: 13 * scale,
                      borderRadius: 20 * scale,
                      backgroundColor: "#FFFFFF45",
                    }}
                  />
                  <Ionicons
                    name={app.icon as any}
                    size={33 * scale}
                    color={app.iconColor}
                  />
                </LinearGradient>

                <Text
                  style={{
                    color: "white",
                    fontSize: 10 * scale,
                    marginTop: 6 * scale,
                    fontWeight: "500",
                  }}
                >
                  {app.name}
                </Text>
              </View>
            ))}

            {/* DrawStep */}
            <Pressable
              onPress={() => router.push("/(tabs)/index" as any)}
              style={{
                width: "23%",
                alignItems: "center",
                marginBottom: 26 * scale,
              }}
            >
              <LinearGradient
                colors={["#C7A5FF", "#8751EF", "#4820A8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  width: 59 * scale,
                  height: 59 * scale,
                  borderRadius: 17 * scale,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 1,
                  borderColor: "#E4D4FF",
                  elevation: 9,
                }}
              >
                <View
                  style={{
                    position: "absolute",
                    top: 2 * scale,
                    left: 7 * scale,
                    width: 43 * scale,
                    height: 13 * scale,
                    borderRadius: 20 * scale,
                    backgroundColor: "#FFFFFF45",
                  }}
                />
                <Ionicons name="pencil" size={34 * scale} color="white" />
              </LinearGradient>

              <Text
                style={{
                  color: "white",
                  fontSize: 10 * scale,
                  marginTop: 6 * scale,
                  fontWeight: "bold",
                }}
              >
                DrawStep
              </Text>
            </Pressable>
          </View>

          {/* Dock */}
          <LinearGradient
            colors={["#FFFFFF65", "#FFFFFF30"]}
            style={{
              marginTop: "auto",
              marginBottom: 12 * scale,
              height: 76 * scale,
              borderRadius: 25 * scale,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-around",
              borderWidth: 1,
              borderColor: "#FFFFFF50",
            }}
          >
            <Ionicons name="call" size={29 * scale} color="white" />
            <Ionicons name="chatbubble" size={29 * scale} color="white" />
            <Ionicons name="compass" size={29 * scale} color="white" />
            <Ionicons name="musical-notes" size={29 * scale} color="white" />
          </LinearGradient>

          {/* Home indicator */}
          <View
            style={{
              width: 105 * scale,
              height: 4 * scale,
              borderRadius: 5,
              backgroundColor: "white",
              alignSelf: "center",
              marginBottom: 7 * scale,
            }}
          />
        </ImageBackground>
      </View>
    </View>
  );
}
