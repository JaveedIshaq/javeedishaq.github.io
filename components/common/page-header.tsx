interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="flex max-w-[720px] flex-col gap-5 pb-14 pt-14 sm:pt-20">
      <h1 className="font-heading text-[44px] font-normal leading-[1.05] tracking-[-0.02em] sm:text-[60px]">
        {title}
      </h1>
      <p className="text-lg leading-relaxed text-body sm:text-xl">{description}</p>
    </div>
  );
}
