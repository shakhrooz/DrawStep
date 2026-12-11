
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { lessons } from "../data/lessons";

const eyeSteps = [
  "Qog‘ozga ko‘zning asosiy shaklini — oval chizing.",
  "Ko‘z qorachig‘i va rangdor qismini belgilang.",
  "Qovoq va kipriklarni chizing.",
  "Soyalar va yorug‘ joylarni qo‘shing.",
  "Mayda detallarni aniqlashtirib, rasmni yakunlang.",
];

const faceSteps = [
  "Yuzning umumiy shaklini oval qilib chizing.",
  "Bosh va soch chizig‘ini, quloqlarni chizing.",
  "Ko‘z, burun va lablarni chizing.",
  "Detallarni aniqlashtiring, soyalarni qo‘shing.",
  "Rasmni yakunlang.",
];

const portraitSteps = [
  "Bosh uchun oval chizing. Tananing umumiy balandligini yengil vertikal chiziq bilan belgilang.",
  "Yelka, ko‘krak va bel joylarini oddiy geometrik shakllar bilan belgilang.",
  "Qo‘llar va oyoqlar uchun yordamchi chiziqlar chizing. Tizza va tirsak joylarini belgilang.",
  "Tana shakllarini birlashtirib, futbolka, shim va oyoq kiyimlarning tashqi chiziqlarini chizing.",
  "Soch turmagi, yuz, quloq, qo‘l va oyoq detallarini aniqlashtiring.",
  "Kiyimdagi burmalarni, cho‘ntaklarni va oyoq kiyim detallarini qo‘shing.",
  "Yuz, soch va kiyimga yengil soyalar tushiring. Tana proporsiyalarini tekshiring.",
  "Yakuniy qoramtir soyalar, yorug‘ joylar va mayda detallarni qo‘shib, rasmni tugating.",
];

const eyeStepImages = [
  require("../../assets/images/lessons/eye_step_1.png"),
  require("../../assets/images/lessons/eye_step_2.png"),
  require("../../assets/images/lessons/eye_step_3.png"),
  require("../../assets/images/lessons/eye_step_4.png"),
  require("../../assets/images/lessons/eye_step_5.png"),
];

const faceStepImages = [
  require("../../assets/images/lessons/face_step_1.png"),
  require("../../assets/images/lessons/face_step_2.png"),
  require("../../assets/images/lessons/face_step_3.png"),
  require("../../assets/images/lessons/face_step_4.png"),
  require("../../assets/images/lessons/face_step_5.png"),
];

const portraitStepImages = [
  require("../../assets/images/lessons/portrait_step_1.png"),
  require("../../assets/images/lessons/portrait_step_2.png"),
  require("../../assets/images/lessons/portrait_step_3.png"),
  require("../../assets/images/lessons/portrait_step_4.png"),
  require("../../assets/images/lessons/portrait_step_5.png"),
  require("../../assets/images/lessons/portrait_step_6.png"),
  require("../../assets/images/lessons/portrait_step_7.png"),
  require("../../assets/images/lessons/portrait_step_8.png"),
];

export default function LessonScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [step, setStep] = useState(0);

  const lesson = lessons.find((item) => item.id === Number(id));

  if (!lesson) {
    return (
      <View style={{ flex: 1, padding: 25 }}>
        <Text>Dars topilmadi.</Text>
      </View>
    );
  }

  const currentSteps =
    lesson.id === 1 ? eyeSteps : lesson.id === 2 ? faceSteps : portraitSteps;

  const currentImages =
    lesson.id === 1
      ? eyeStepImages
      : lesson.id === 2
      ? faceStepImages
      : portraitStepImages;

  const totalSteps = currentSteps.length;
  const progress = ((step + 1) / totalSteps) * 100;

  return (
    <View style={{ flex: 1, backgroundColor: "#F8F6FF" }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 25 }}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: "#5525B8", fontSize: 18 }}>
            ‹ Orqaga
          </Text>
        </Pressable>

        <Text
          style={{
            color: "#171329",
            fontSize: 30,
            fontWeight: "bold",
            marginTop: 25,
          }}
        >
          {lesson.title}
        </Text>

        <Text style={{ color: "#713DE0", fontSize: 16, marginTop: 8 }}>
          ⭐ {lesson.level} daraja
        </Text>

        <Image
          source={currentImages[step]}
          resizeMode="contain"
          style={{
            width: "100%",
            height: 320,
            marginTop: 22,
            borderRadius: 20,
          }}
        />

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 22,
          }}
        >
          <Text style={{ fontSize: 21, fontWeight: "bold", color: "#171329" }}>
            {step + 1}-bosqich / {totalSteps}
          </Text>

          <Text style={{ fontSize: 18, fontWeight: "bold", color: "#5525B8" }}>
            {Math.round(progress)}%
          </Text>
        </View>

        <View
          style={{
            height: 10,
            backgroundColor: "#E4DDF8",
            borderRadius: 10,
            marginTop: 12,
          }}
        >
          <View
            style={{
              width: `${progress}%`,
              height: 10,
              backgroundColor: "#6735D0",
              borderRadius: 10,
            }}
          />
        </View>

        <View
          style={{
            backgroundColor: "#EAE2FF",
            padding: 20,
            borderRadius: 20,
            marginTop: 25,
          }}
        >
          <Text style={{ color: "#21143D", fontSize: 19, lineHeight: 29 }}>
            {currentSteps[step]}
          </Text>
        </View>
      </ScrollView>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 20,
          paddingTop: 14,
          paddingBottom: 20,
          backgroundColor: "#F8F6FF",
          borderTopWidth: 1,
          borderTopColor: "#E4DDF8",
        }}
      >
        <Pressable
          onPress={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          style={{
            backgroundColor: step === 0 ? "#EDEAF5" : "#EAE2FF",
            padding: 16,
            borderRadius: 18,
            minWidth: 125,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#5525B8", fontWeight: "bold" }}>
            ← Oldingi
          </Text>
        </Pressable>

        <Pressable
          onPress={() => {
            if (step < totalSteps - 1) {
              setStep(step + 1);
            } else {
              router.back();
            }
          }}
          style={{
            backgroundColor: "#6735D0",
            padding: 16,
            borderRadius: 18,
            minWidth: 125,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>
            {step === totalSteps - 1 ? "Yakunlash ✓" : "Keyingi →"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
