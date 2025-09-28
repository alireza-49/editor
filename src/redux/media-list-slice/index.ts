import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MediaListType, MediaType } from "./types";
import { v7 as uuid } from "uuid";

const initialState: { mediaList: MediaListType } = { mediaList: [] };

const mediaListSlice = createSlice({
  name: "media-list-slice",
  initialState,
  reducers: {
    mediaListAddMedia: (
      state,
      action: PayloadAction<Omit<MediaType, "id"> | Omit<MediaType, "id">[]>
    ) => {
      if (Array.isArray(action.payload)) {
        state.mediaList = state.mediaList.concat(
          action.payload.map((item) => ({ ...item, id: uuid() }))
        );
      } else {
        state.mediaList.push({
          ...action.payload,
          id: uuid(),
        });
      }
    },
    mediaListRemoveMedia: (state, action: PayloadAction<{ id: string }>) => {
      const indexOfItem = state.mediaList.findIndex(
        (item) => item.id === action.payload.id
      );
      if (indexOfItem < 0) return;
      else {
        state.mediaList.splice(indexOfItem, 1);
      }
    },
    mediaListClearMedia: (state) => {
      state.mediaList = structuredClone(initialState.mediaList);
    },
  },
});

export default mediaListSlice.reducer;
export const { mediaListAddMedia, mediaListClearMedia, mediaListRemoveMedia } =
  mediaListSlice.actions;
