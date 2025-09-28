export type TimelineTrackType = {
  number: number;
  mediaIds: string[];
  length: number;
};

export enum TimeLineMediaItemEnum {
  VIDEO = "video",
  IMAGE = "image",
  AUDIO = "audio",
  TEXT = "text",
}

export interface BaseTimelineItemType<ItemType extends TimeLineMediaItemEnum> {
  type: ItemType;
  name: string;
  readonly id: string;
  positionInMillisecondsOnTrack: number;
  sliceOfItemChosen: [number, number];
  trackNumber: number;
}
export interface TimelineVideoItemType
  extends BaseTimelineItemType<TimeLineMediaItemEnum.VIDEO> {
  readonly sourceMediaId: string;
  readonly length: number;
  noAudio: boolean;
  AudioId: string | null;
  speed: number;
  crop: {
    topLeft: number;
    topRight: number;
    bottomRight: number;
    bottomLeft: number;
  };
  position: { top: number; left: number };
  rotation: number;
  corners: {
    topLeft: number;
    topRight: number;
    bottomRight: number;
    bottomLeft: number;
  };
  objectFit: "cover" | "contain" | "fill" | "auto";
  objectPosition: [number, number];
}

export interface TimelineAudioItemType
  extends BaseTimelineItemType<TimeLineMediaItemEnum.AUDIO> {
  readonly sourceMediaId: string;
  readonly length: number;
  speed: number;
  volumeChanges: { position: number; volumePercent: number; id: string }[];
  attachedToVideo: boolean;
  videoId: string | null;
}

export interface TimelineItemImageType
  extends BaseTimelineItemType<TimeLineMediaItemEnum.IMAGE> {
  readonly sourceMediaId: string;
  crop: {
    topLeft: number;
    topRight: number;
    bottomRight: number;
    bottomLeft: number;
  };
  position: { top: number; left: number };
  rotation: number;
  corners: {
    topLeft: number;
    topRight: number;
    bottomRight: number;
    bottomLeft: number;
  };
  objectFit: "cover" | "contain" | "fill" | "auto";
  objectPosition: [number, number];
}

export interface TimelineItemTextType
  extends BaseTimelineItemType<TimeLineMediaItemEnum.TEXT> {
  text: string;
  font: string;
  fontSize: string;
  fontWeight: string;
  color: string;
  position: { top: number; left: number };
  rotation: number;
}

export type TimelineItemType =
  | TimelineAudioItemType
  | TimelineItemTextType
  | TimelineItemImageType
  | TimelineVideoItemType;

export type TimelineItemNoIdType =
  | Omit<TimelineAudioItemType, "id">
  | Omit<TimelineItemTextType, "id">
  | Omit<TimelineItemImageType, "id">
  | Omit<TimelineVideoItemType, "id">;

export type TimelineSliceType = {
  selected: string[];
  items: Record<string, TimelineItemType>;
  tracks: TimelineTrackType[];
  length: number;
  playing: boolean;
  trackerPosition: number;
  zoom: number;
  height: number;
};
