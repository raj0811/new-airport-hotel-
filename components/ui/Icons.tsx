export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.5-6.100c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300.1-.200 0-.300 0-.400l-.8-1.800c-.2-.500-.4-.400-.6-.400h-.5c-.2 0-.4.1-.7.300-.2.200-.9.900-.9 2.200s.9 2.500 1.100 2.700c.1.200 1.800 2.800 4.500 3.900 1.600.700 2.300.700 3.100.600.500-.100 1.500-.600 1.700-1.200.2-.600.2-1.100.2-1.200-.1-.100-.3-.200-.5-.300Z" />
    </svg>
  );
}

export function DietMark({ veg }: { veg: boolean }) {
  return (
    <span role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"} title={veg ? "Vegetarian" : "Non-vegetarian"}
      className={`inline-grid size-[14px] shrink-0 place-items-center border-[1.5px] ${veg ? "border-[#1d7a3a]" : "border-[#9a3b22]"}`}>
      {veg ? <span className="size-[6px] rounded-full bg-[#1d7a3a]" /> : <span className="h-0 w-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-[#9a3b22]" />}
    </span>
  );
}
