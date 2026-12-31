type Practice = {
  id: string;
  title: string;
  sheets: { file: string; label: string; pages: number }[];
};

export const practices: Practice[] = [
  {
    id: "hands",
    title: "Hand Exercise",
    sheets: [{ file: "hands", label: "Hand Exercise", pages: 1 }],
  },
  {
    id: "legs",
    title: "Leg Exercise & Foot Reflexology",
    sheets: [{ file: "legs", label: "Leg Exercise & Foot Reflexology", pages: 2 }],
  },
  {
    id: "breathing",
    title: "Neuro-Muscular Breathing Exercise",
    sheets: [{ file: "breathing", label: "Neuro-Muscular Breathing Exercise", pages: 2 }],
  },
  {
    id: "eyes",
    title: "Eye Exercise",
    sheets: [{ file: "eyes", label: "Eye Exercise", pages: 2 }],
  },
  {
    id: "kabalapathy",
    title: "Kabalapathy",
    sheets: [{ file: "kabalapathy", label: "Kabalapathy", pages: 1 }],
  },
  {
    id: "makarasana",
    title: "Maharasanam",
    sheets: [
      { file: "makarasana-a", label: "Maharasanam Part A", pages: 3 },
      { file: "makarasana-b", label: "Maharasanam Part B", pages: 4 },
    ],
  },
  { id: "exercise-7", title: "Exercise 7", sheets: [] },
  { id: "exercise-8", title: "Exercise 8", sheets: [] },
];
