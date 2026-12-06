import { Post } from "@/types";
import { bilgirotasiEgitimPratikPosts } from "./bilgirotasi-egitim-pratik";
import { bilgirotasiOyunAPosts } from "./bilgirotasi-oyun-a";
import { bilgirotasiOyunBPosts } from "./bilgirotasi-oyun-b";

export const bilgirotasiPosts: Post[] = [
  ...bilgirotasiEgitimPratikPosts,
  ...bilgirotasiOyunAPosts,
  ...bilgirotasiOyunBPosts
];
