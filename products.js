// Shared product list. Edit names, prices and categories here.
export const PRODUCTS = [
  { id: "p1", name: "Classic Gold Frame (A4)",   cat: "photo", price: 120, color: "#d4a017", shape: "" },
  { id: "p2", name: "Royal Blue Frame (A3)",     cat: "wall",  price: 180, color: "#0b3d91", shape: "" },
  { id: "p3", name: "Black Modern Frame (A4)",   cat: "photo", price: 100, color: "#1b1b1b", shape: "" },
  { id: "p4", name: "Wooden Photo Frame (5x7)",  cat: "photo", price: 85,  color: "#7a5230", shape: "wide" },
  { id: "p5", name: "Round Gold Frame",          cat: "round", price: 150, color: "#b78707", shape: "round" },
  { id: "p6", name: "White Gallery Frame (A2)",  cat: "wall",  price: 220, color: "#e9edf5", shape: "" }
];
export const CATEGORIES = [
  { id: "all", label: "All frames" }, { id: "photo", label: "Photo frames" },
  { id: "wall", label: "Wall art frames" }, { id: "round", label: "Round frames" }
];
export const money = n => "GH₵" + Number(n).toLocaleString("en-GH", { maximumFractionDigits: 2 });
