function CarteMonture({ className }: { className: string}) {
  return (
    <article className={`@container border border-red-600 ${className}`}>
      <div className="flex flex-col @md:flex-row">
        <img className="size-24 shrink-0" src="" />
        <p>Un nom et un prix</p>
      </div>
    </article>
  );
}
export function Brouillon2() {
  return (
    <div className="flex">
      <CarteMonture className={"flex-1"} />
      <CarteMonture className={"w-56"} />
    </div>
  );
}
