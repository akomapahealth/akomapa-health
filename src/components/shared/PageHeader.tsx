export default function PageHeader({
    title,
    description,
    className = "",
  }: {
    title: string;
    description?: string;
    className?: string;
  }) {
    return (
      <div className={`mx-auto mb-12 max-w-4xl text-center ${className}`}>
        <h1 className="font-heading text-4xl font-medium leading-tight text-night dark:text-paper sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-relaxed text-ink/80 dark:text-mist/80 sm:text-xl">
            {description}
          </p>
        )}
      </div>
    );
  }
