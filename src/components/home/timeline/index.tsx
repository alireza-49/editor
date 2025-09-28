import { useAppSelector } from "@/redux/store";
import React from "react";

const Timeline = () => {
  const height = useAppSelector((state) => state.timelineSlice.height);
  const tracks = useAppSelector((state) => state.timelineSlice.tracks);
  return (
    <div
      className={`w-12/12 relative`}
      style={{
        height,
      }}
    >
      <div className='flex flex-row items-center justify-center h-6 border-1 border-sky-700'>
        f
      </div>
      <div className='flex flex-col-reverse max-h-[calc(100% - var(--spacing) * 6)] h-[calc(100%-var(--spacing)*6)] overflow-scroll scroll-bar-hidden'>
        {tracks.map((track) => {
          {
            return (
              <div
                key={track.number}
                className='flex flex-row border-1 border-black border-collapse h-12 '
              >
                <div
                  key={track.number}
                  className='flex w-12  justify-center items-center border-1 border-black'
                >
                  {track.number}
                </div>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};

export default Timeline;
