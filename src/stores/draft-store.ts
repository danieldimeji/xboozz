import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TweetDraft, ThreadDraft } from "@/types/content";

interface DraftState {
  tweetDrafts: TweetDraft[];
  threadDrafts: ThreadDraft[];
  addTweetDrafts: (drafts: TweetDraft[]) => void;
  addThreadDraft: (draft: ThreadDraft) => void;
  removeDraft: (id: string) => void;
  clearDrafts: () => void;
}

export const useDraftStore = create<DraftState>()(
  persist(
    (set) => ({
      tweetDrafts: [],
      threadDrafts: [],
      addTweetDrafts: (drafts) =>
        set((state) => ({ tweetDrafts: [...drafts, ...state.tweetDrafts] })),
      addThreadDraft: (draft) =>
        set((state) => ({ threadDrafts: [draft, ...state.threadDrafts] })),
      removeDraft: (id) =>
        set((state) => ({
          tweetDrafts: state.tweetDrafts.filter((d) => d.id !== id),
          threadDrafts: state.threadDrafts.filter((d) => d.id !== id),
        })),
      clearDrafts: () => set({ tweetDrafts: [], threadDrafts: [] }),
    }),
    { name: "xboozz-drafts" }
  )
);
