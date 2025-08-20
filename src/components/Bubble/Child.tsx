import React from "react";

interface ChildData {
  name: string;
  image?: string;
  color: string;
}

interface ChildProps {
  data?: ChildData; // opsiyonel yaptık
  className?: string;
}

export function Child({ data, className }: ChildProps) {
  if (!data) return null; // data yoksa render etme

  return (
    <div className={className} style={{ backgroundColor: data.color }}>
      {data.image ? (
        <img src={data.image} alt={data.name} className="w-20" />
      ) : (
        <div></div>
      )}
    </div>
  );
}