import Image from "next/image";
import type { ReactNode } from "react";

type CardProps = {
  title: string;
  description: string;
  image?: string;
  action?: ReactNode;
};

export default function Card({
  title,
  description,
  image,
  action,
}: CardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      {image && (
        <Image
          src={image}
          alt=""
          width={400}
          height={200}
          className="mb-4 rounded-lg"
        />
      )}

      <h2 className="text-xl font-semibold text-slate-900">
        {title}
      </h2>

      <p className="mt-2 text-slate-600">
        {description}
      </p>

      {action && <div className="mt-4">{action}</div>}
    </article>
  );
}