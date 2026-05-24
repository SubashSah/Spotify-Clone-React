import { formatTime } from '../utils/formatTime';

export default function PlayBar({
  currentSong,
  isPlaying,
  handlePlayPause,
  currentTime,
  duration,
  handleSeekBar,
  handleVolume,
  handleNext,
  handlePre,
  volume,
  handleMute
}) {

  return (
    <>
      <div className="playbar flex flex-col bg-[#00614e69] h-17.5 rounded-[15px] absolute w-full bottom-0">
        <div className="itembar flex justify-between items-center  pr-2 pl-2 mt-2.5">
          <div className="songinfo w-37.5 overflow-hidden whitespace-nowrap">{currentSong?.name || ''}</div>
          <div className="songbuttons flex justify-center items-center gap-2.5">
            <img src="pre.svg" alt=""
              onClick={handlePre}
              className="w-8.75" />
            <img
              src={isPlaying ? 'pause.svg' : 'playbtn.svg'}
              onClick={handlePlayPause}
              alt="" className="w-8.75" />
            <img src="next.svg" alt=""
              onClick={handleNext}
              className="w-8.75" />
          </div>
          <div className="songTimeVol flex flex-col justify-center items-center">
            <div className="songtime">{formatTime(currentTime)}/{duration ? formatTime(duration) : "00:00"}</div>
            <div className="volume flex gap-0.5">
              <img src={volume === 0 ? 'muted.svg' : 'volume.svg'}
                alt=""
                onClick={handleMute}
                className="invert cursor-pointer" />
              <input type="range"
                min={0}
                max={100}
                value={volume}
                onChange={handleVolume}
                className="w-17.5 cursor-pointer" />
            </div>
          </div>
        </div>
        <div className="seekbar">
          <input type="range"
            min={0}
            max={duration || 0}
            value={currentTime}
            onChange={handleSeekBar}
            className=" custom-range w-full absolute bottom-0 " />
        </div>
      </div>
    </>
  )
}