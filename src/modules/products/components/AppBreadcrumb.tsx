import { Fragment } from 'react';
import { Link } from 'react-router-dom';

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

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
        <Breadcrumb>
            <BreadcrumbList>
                {/*──1. Breadcrumb Items────────────────────────────────*/}
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;
                    const isClickable = Boolean(item.path);

                    return (
                        <Fragment key={`${item.label}-${index}`}>
                            <BreadcrumbItem>
                                {/*──1.1 Link────────────────────────────────────*/}
                                {isClickable ? (
                                    <BreadcrumbLink>
                                        <Link to={item.path!}>
                                            {item.label}
                                        </Link>
                                    </BreadcrumbLink>
                                ) : (
                                    <BreadcrumbPage className={`text-muted-foreground cursor-default ${isLast && 'text-primary'}`}>
                                        {item.label}
                                    </BreadcrumbPage>
                                )}
                            </BreadcrumbItem>

                            {/*──1.2 Separator──────────────────────────────*/}
                            {!isLast && <BreadcrumbSeparator />}
                        </Fragment>
                    );
                })}
            </BreadcrumbList>
        </Breadcrumb>
    );
}