interface SectionTitleProps {
  title: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}

const SectionTitle = ({
  title,
  subtitle,
  center = false,
  className = '',
}: SectionTitleProps) => {
  return (
    <div className={`mb-10 ${center ? 'text-center' : ''} ${className}`}>
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-gray-600 max-w-3xl">
          {subtitle}
        </p>
      )}
      <div className={`h-1 w-20 bg-red-700 mt-4 ${center ? 'mx-auto' : ''}`}></div>
    </div>
  );
};

export default SectionTitle;