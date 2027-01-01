/** A headline whose closing full stop is set in the accent red (or in ink on a red ground). */
export function Stop({ children }: { children: string }) {
  const text = children.replace(/\.$/, "");
  return (
    <>
      {text}
      {text !== children && <span className="text-red in-[.floor-red]:text-ink">.</span>}
    </>
  );
}
