import PersonPhoto from "./PersonPhoto";

export default function ArchivePersonCard({
  name,
  photoAsset,
}: {
  name: string;
  photoAsset?: string;
}) {
  return (
    <div className="archive-person-card">
      <PersonPhoto src={photoAsset} alt={name} size={88} />
      <p className="archive-person-name">{name}</p>
    </div>
  );
}
