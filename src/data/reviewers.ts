import type { Reviewer } from "@/lib/types";

export const REVIEWERS: Reviewer[] = [
  {
    id: "you",
    name: "You",
    role: "Stakeholder (not in room)",
    attended: false,
    completion: 100,
  },
  {
    id: "alex",
    name: "Alex",
    role: "Product",
    attended: true,
    completion: 100,
  },
  {
    id: "maria",
    name: "Maria",
    role: "Operations",
    attended: true,
    completion: 83,
  },
  {
    id: "david",
    name: "David",
    role: "Engineering",
    attended: true,
    completion: 100,
  },
  {
    id: "sophie",
    name: "Sophie",
    role: "Legal",
    attended: false,
    completion: 50,
  },
];

export const YOU_ID = "you";
