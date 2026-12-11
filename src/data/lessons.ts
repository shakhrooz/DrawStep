import type { ImageSourcePropType } from "react-native";

type Lesson = {
  id: number;
  title: string;
  level: string;
  image: ImageSourcePropType;
};

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "Ko‘z chizish",
    level: "Oson",
    image: require("../../assets/images/lessons/eye.png"),
  },
  {
    id: 2,
    title: "Yuz chizish",
    level: "O‘rta",
    image: require("../../assets/images/lessons/face.png"),
  },
  {
    id: 3,
    title: "Portret chizish",
    level: "Qiyin",
    image: require("../../assets/images/lessons/portrait.png"),
  },
];