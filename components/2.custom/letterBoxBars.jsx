const LetterboxBars = () => (
  <>
    <div
      data-edge="top"
      className="letterbox-bar absolute inset-x-0 top-0 h-(--letterbox-bar) bg-black"
    />
    <div
      data-edge="bottom"
      className="letterbox-bar absolute inset-x-0 bottom-0 h-(--letterbox-bar) bg-black"
    />
  </>
);

export default LetterboxBars;
