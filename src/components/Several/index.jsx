export function Label({ ...props }) {
  return <label {...props} className="text-white text-500 text-[12px]" />;
}

export function Span({ children, ...props }) {
  return (
    <span {...props} className="text-[#fe7e5d]">
      {children}
    </span>
  );
}

export function CardUsers({ children, ...props }) {
  return (
    <div
      {...props}
      className="bg-[#252D48] border-[#fe7e5d] border-2 p-4 rounded-4xl flex justify-between items-center gap-5 m-2 max-w-[400px]"
    >
      {children}
    </div>
  );
}
