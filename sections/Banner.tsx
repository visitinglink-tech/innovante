import Image from "next/image";

export default function Banner() {
  return (
    <div>
      <Image
        src="/assets/kitchen.webp"
        alt="Innovante Laminates"
        width={750}
        height={900}
        sizes="60vw"
        className="mx-auto h-auto w-[90%] rounded-md md:hidden"
      />
      <Image
        src="/assets/cabinet.webp"
        alt="Innovante Laminates"
        width={1920}
        height={400}
        sizes="60vw"
        className="mx-auto hidden h-[50vh] w-[80%] rounded-lg md:block"
      />
    </div>
  );
}
