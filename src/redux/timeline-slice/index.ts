import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  TimelineAudioItemType,
  TimelineItemNoIdType,
  TimeLineMediaItemEnum,
  TimelineSliceType,
  TimelineVideoItemType,
} from "./types";
import { v7 as uuid } from "uuid";
const initialState: TimelineSliceType = {
  selected: [],
  height: 350,
  items: {},
  length: 10 * 1000,
  playing: false,
  trackerPosition: 0,
  tracks: [
    {
      length: 10 * 1000,
      mediaIds: [],
      number: 0,
    },
  ],
  zoom: 1,
};
const timelineSlice = createSlice({
  name: "timeline-slice",
  initialState,
  reducers: {
    timelineSliceChangeHeight: (state, action: PayloadAction<number>) => {
      state.height = action.payload;
    },
    timelineAddToSelected: (state, action: PayloadAction<string[]>) => {
      state.selected = state.selected.concat(action.payload);
    },
    timelineSelect: (state, action: PayloadAction<string[]>) => {
      state.selected = action.payload;
    },
    timelineDeselectAll: (state) => {
      state.selected = [];
    },
    timelineRemoveFromSelected: (
      state,
      action: PayloadAction<{ id: string }>
    ) => {
      const itemId = state.selected.indexOf(action.payload.id);
      if (itemId < 0) {
        return;
      }
      state.selected.splice(itemId, 1);
    },
    timelineSliceAddItems: (
      state,
      action: PayloadAction<{ items: TimelineItemNoIdType[] }>
    ) => {
      action.payload.items.forEach((item) => {
        const id = uuid();
        state.items[id] = {
          ...item,
          id,
        };
      });
    },
    timelineSliceDeleteItems: (
      state,
      action: PayloadAction<{ itemIds: string[] }>
    ) => {
      action.payload.itemIds.forEach((id) => {
        if (!state.items[id]) return;
        delete state.items[id];
        state.tracks.every((track) => {
          const itemIndex = track.mediaIds.findIndex(
            (mediaId) => mediaId === id
          );
          if (itemIndex < 0) return true;
          else {
            track.mediaIds.splice(itemIndex, 1);
            return false;
          }
        });
      });
    },
    timelineSliceChangeItemPositionOnTrack: (
      state,
      { payload: { id, newPos } }: PayloadAction<{ id: string; newPos: number }>
    ) => {
      state.items[id].positionInMillisecondsOnTrack = newPos;
      const trackLength = state.tracks[state.items[id].trackNumber].length;
      const [itemStart, itemEnd] = state.items[id].sliceOfItemChosen;
      const itemLength = itemEnd - itemStart;
      const newTrackLength = itemLength + newPos;
      if (newTrackLength > trackLength) {
        state.tracks[state.items[id].trackNumber].length = newTrackLength;
      }
    },
    timelineSliceChangeItemSlice: (
      state,
      {
        payload: { id, newSlice },
      }: PayloadAction<{ id: string; newSlice: [number, number] }>
    ) => {
      const trackNumber = state.items[id].trackNumber;
      const trackLength = state.tracks[trackNumber].length;
      if (state.items[id].sliceOfItemChosen[1] < newSlice[1]) {
        if (
          newSlice[1] > trackLength ||
          state.items[id].sliceOfItemChosen[1] === trackLength
        ) {
          state.tracks[trackNumber].length = newSlice[1];
        }
      }
      state.items[id].sliceOfItemChosen = newSlice;
    },
    timelineSliceChangeItemTrack: (
      state,
      {
        payload: { id, newTrack, startPos },
      }: PayloadAction<{ id: string; newTrack: number; startPos: number }>
    ) => {
      const oldTrackNumber = state.items[id].trackNumber;
      const item = state.items[id];
      state.items[id].trackNumber = newTrack;
      state.items[id].positionInMillisecondsOnTrack = startPos;

      state.tracks[oldTrackNumber].mediaIds = state.tracks[
        oldTrackNumber
      ].mediaIds.filter((itemId) => itemId !== id);
      if (state.tracks[oldTrackNumber].length === item.sliceOfItemChosen[1]) {
        state.tracks[oldTrackNumber].length -=
          item.sliceOfItemChosen[1] - item.sliceOfItemChosen[0];
      }
      state.items[id].trackNumber = newTrack;
      if (
        startPos + item.sliceOfItemChosen[1] >
        state.tracks[newTrack].length
      ) {
        state.tracks[newTrack].length = startPos + item.sliceOfItemChosen[1];
      }
      state.tracks[newTrack].mediaIds.push(id);
    },
    timelineSliceChangeVideoAudioState: (
      state,
      {
        payload: { id, changeTo },
      }: PayloadAction<{ id: string; changeTo: boolean }>
    ) => {
      if (state.items[id].type === TimeLineMediaItemEnum.VIDEO) {
        state.items[id].noAudio = changeTo;
      }
    },
    timelineSliceChangeMediaSpeed: (
      state,
      { payload: { id, speed } }: PayloadAction<{ id: string; speed: number }>
    ) => {
      if (
        state.items[id].type === TimeLineMediaItemEnum.VIDEO ||
        state.items[id].type === TimeLineMediaItemEnum.AUDIO
      ) {
        state.items[id].speed = speed;
      }
    },
    timelineSliceChangeMediaCrop: (
      state,
      {
        payload: { id, newCrop },
      }: PayloadAction<{ id: string; newCrop: TimelineVideoItemType["crop"] }>
    ) => {
      if (
        state.items[id].type === TimeLineMediaItemEnum.VIDEO ||
        state.items[id].type === TimeLineMediaItemEnum.IMAGE
      ) {
        state.items[id].crop = newCrop;
      }
    },
    timelineSliceChangeMediaCorners: (
      state,
      {
        payload: { id, newCorners },
      }: PayloadAction<{
        id: string;
        newCorners: TimelineVideoItemType["corners"];
      }>
    ) => {
      if (
        state.items[id].type === TimeLineMediaItemEnum.VIDEO ||
        state.items[id].type === TimeLineMediaItemEnum.IMAGE
      ) {
        state.items[id].corners = newCorners;
      }
    },

    timelineSliceChangeMediaRotation: (
      state,
      {
        payload: { id, newRotation },
      }: PayloadAction<{
        id: string;
        newRotation: TimelineVideoItemType["rotation"];
      }>
    ) => {
      if (
        state.items[id].type === TimeLineMediaItemEnum.VIDEO ||
        state.items[id].type === TimeLineMediaItemEnum.IMAGE ||
        state.items[id].type === TimeLineMediaItemEnum.TEXT
      ) {
        state.items[id].rotation = newRotation;
      }
    },
    timelineSliceChangeMediaPosition: (
      state,
      {
        payload: { id, newPosition },
      }: PayloadAction<{
        id: string;
        newPosition: TimelineVideoItemType["position"];
      }>
    ) => {
      if (
        state.items[id].type === TimeLineMediaItemEnum.VIDEO ||
        state.items[id].type === TimeLineMediaItemEnum.IMAGE ||
        state.items[id].type === TimeLineMediaItemEnum.TEXT
      ) {
        state.items[id].position = newPosition;
      }
    },
    timelineSliceChangeMediaObjectFit: (
      state,
      {
        payload: { id, newObjectFit },
      }: PayloadAction<{
        id: string;
        newObjectFit: TimelineVideoItemType["objectFit"];
      }>
    ) => {
      if (
        state.items[id].type === TimeLineMediaItemEnum.VIDEO ||
        state.items[id].type === TimeLineMediaItemEnum.IMAGE
      ) {
        state.items[id].objectFit = newObjectFit;
      }
    },
    timelineSliceChangeMediaObjectPosition: (
      state,
      {
        payload: { id, newObjectPosition },
      }: PayloadAction<{
        id: string;
        newObjectPosition: TimelineVideoItemType["objectPosition"];
      }>
    ) => {
      if (
        state.items[id].type === TimeLineMediaItemEnum.VIDEO ||
        state.items[id].type === TimeLineMediaItemEnum.IMAGE
      ) {
        state.items[id].objectPosition = newObjectPosition;
      }
    },
    timelineSliceChangeAddAudioVolumeChanges: (
      state,
      {
        payload: { id, newVolumeChanges },
      }: PayloadAction<{
        id: string;
        newVolumeChanges: Omit<
          TimelineAudioItemType["volumeChanges"][0],
          "id"
        >[];
      }>
    ) => {
      if (state.items[id].type === TimeLineMediaItemEnum.AUDIO) {
        newVolumeChanges.forEach((item) => {
          (state.items[id] as TimelineAudioItemType).volumeChanges.push({
            ...item,
            id: uuid(),
          });
        });
      }
    },
    timelineSliceChangeRemoveAudioVolumeChanges: (
      state,
      {
        payload: { id, toRemove },
      }: PayloadAction<{
        id: string;
        toRemove: string[];
      }>
    ) => {
      if (state.items[id].type === TimeLineMediaItemEnum.AUDIO) {
        const oldVolumeChanges = (state.items[id] as TimelineAudioItemType)
          .volumeChanges;
        (state.items[id] as TimelineAudioItemType).volumeChanges =
          oldVolumeChanges.filter((i) => !!toRemove.find((id) => id === i.id));
      }
    },

    timelineSliceChangeTextContent: (
      state,
      {
        payload: { id, text },
      }: PayloadAction<{
        id: string;
        text: string;
      }>
    ) => {
      if (state.items[id].type === TimeLineMediaItemEnum.TEXT) {
        state.items[id].text = text;
      }
    },
    timelineSliceChangeTextFontSize: (
      state,
      {
        payload: { id, fontSize },
      }: PayloadAction<{
        id: string;
        fontSize: string;
      }>
    ) => {
      if (state.items[id].type === TimeLineMediaItemEnum.TEXT) {
        state.items[id].fontSize = fontSize;
      }
    },
    timelineSliceChangeTextFont: (
      state,
      {
        payload: { id, font },
      }: PayloadAction<{
        id: string;
        font: string;
      }>
    ) => {
      if (state.items[id].type === TimeLineMediaItemEnum.TEXT) {
        state.items[id].font = font;
      }
    },
    timelineSliceChangeTextFontWeight: (
      state,
      {
        payload: { id, fontWeight },
      }: PayloadAction<{
        id: string;
        fontWeight: string;
      }>
    ) => {
      if (state.items[id].type === TimeLineMediaItemEnum.TEXT) {
        state.items[id].fontWeight = fontWeight;
      }
    },
    timelineSliceChangeTextColor: (
      state,
      {
        payload: { id, color },
      }: PayloadAction<{
        id: string;
        color: string;
      }>
    ) => {
      if (state.items[id].type === TimeLineMediaItemEnum.TEXT) {
        state.items[id].color = color;
      }
    },
  },
});

export default timelineSlice.reducer;
export const {} = timelineSlice.actions;
