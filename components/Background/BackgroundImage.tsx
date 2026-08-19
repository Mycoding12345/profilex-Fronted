export default function BackgroundImage() {
  return (
    <>
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
      />
      <img  />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-10" />
    </>
  );
}
