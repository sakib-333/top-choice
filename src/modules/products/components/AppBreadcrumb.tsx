import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export type AppBreadcrumbItem = {
    label: string;
    path?: string;
};

type AppBreadcrumbProps = {
    items: AppBreadcrumbItem[];
};

export default function AppBreadcrumb({
    items,
}: AppBreadcrumbProps) {
    return (
        <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    return (
                        <Fragment key={`${item.label}-${index}`}>
                            <li className="flex items-center">
                                {item.path && !isLast ? (
                                    <Link
                                        to={item.path}
                                        className="text-muted-foreground transition-colors hover:text-primary"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span
                                        className={
                                            isLast
                                                ? "font-medium text-primary"
                                                : "text-muted-foreground"
                                        }
                                        aria-current={isLast ? "page" : undefined}
                                    >
                                        {item.label}
                                    </span>
                                )}
                            </li>

                            {!isLast && (
                                <ChevronRight
                                    className="size-4 text-muted-foreground"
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