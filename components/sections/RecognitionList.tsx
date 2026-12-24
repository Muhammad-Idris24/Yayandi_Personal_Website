import { about } from "@/lib/content/site";

/** Awards and selections, with fellowships listed separately so they are not read as awards. */
export function RecognitionList() {
  const { awardsHeading, awards, fellowshipsHeading, fellowships } = about.recognition;
  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
      <div>
        <h3 className="font-sans text-base font-medium text-gold">{awardsHeading}</h3>
        <ul className="mt-4 border-t border-ash-line">
          {awards.map((item) => (
            <li key={item.title} className="border-b border-ash-line py-4">
              <p className="display-sm">{item.title}</p>
              <p className="mt-1.5 text-mist">{item.year ? `${item.by}, ${item.year}` : item.by}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-sans text-base font-medium text-gold">{fellowshipsHeading}</h3>
        <ul className="mt-4 border-t border-ash-line">
          {fellowships.map((item) => (
            <li key={item} className="display-sm border-b border-ash-line py-4">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
