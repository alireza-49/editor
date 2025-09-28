export type FFmpegVideoFormat =
  | "mp4"
  | "webm"
  | "mkv"
  | "avi"
  | "mov"
  | "flv"
  | "ts";

export type FFmpegAudioFormat = "mp3" | "wav" | "ogg" | "aac" | "flac";

export type FFmpegImageFormat = "png" | "jpg" | "jpeg" | "bmp" | "ppm" | "gif";

export type FFmpegSupportedFormat =
  | FFmpegVideoFormat
  | FFmpegAudioFormat
  | FFmpegImageFormat;

export type FFmpegPartialFormat =
  | "hevc"
  | "h265"
  | "vp9"
  | "av1"
  | "m2ts"
  | "srt"
  | "ass"
  | "prores"
  | "dnxhd";

export type FFmpegAllKnownFormat = FFmpegSupportedFormat | FFmpegPartialFormat;

export type MediaType = {
  id: string;
  fileName: string;
  type: "video" | "image" | "gif" | "audio";
  extension: FFmpegAllKnownFormat;
  size: number;
  localFileAddress: string;
  timestamp: number;
};

export type MediaListType = MediaType[];
