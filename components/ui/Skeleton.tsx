interface SkeletonProps {
    className?: string;
    count?: number;
}

export const Skeleton = ({ className, count = 3 }: SkeletonProps) => {
    const skeletonClasses = `animate-pulse rounded-md bg-primary/10 w-20 h-20 ${className || ''}`;
    
    return (
        <>
            {[...Array(count)].map((_, index) => (
                <div key={index} className={skeletonClasses}></div>
            ))}
        </>
    );
};