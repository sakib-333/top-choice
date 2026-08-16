import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

/*──1. Types & Interfaces─────────────────────────────────*/
export type AppBreadcrumbItem = {
    label: string;
    path?: string;
};

type AppBreadcrumbProps = {
    items: AppBreadcrumbItem[];
};

/*──2. AppBreadcrumb Component────────────────────────────*/
export default function AppBreadcrumb({
    items,
}: AppBreadcrumbProps) {
    return (
        <nav
            aria-label="Breadcrumb"
            className="pb-4"
        >
            <ol className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    return (
                        <Fragment key={`${item.label}-${index}`}>
                            <li className="flex items-center">
                                {item.path && !isLast ? (
                                    <Link
                                        to={item.path}
                                        className="text-muted-foreground transition-colors hover:text-primary max-w-25 sm:max-w-40 truncate"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span
                                        className={
                                            isLast
                                                ? "font-medium text-primary max-w-30 sm:max-w-50 truncate"
                                                : "text-muted-foreground max-w-25 sm:max-w-40 truncate"
                                        }
                                        aria-current={isLast ? "page" : undefined}
                                    >
                                        {item.label}
                                    </span>
                                )}
                            </li>

                            {!isLast && (
                                <ChevronRight
                                    className="size-3.5 sm:size-4 shrink-0 text-muted-foreground"
                                    strokeWidth={1.8}
                                />
                            )}
                        </Fragment>
                    );
                })}
            </ol>
        </nav>
    );
}
