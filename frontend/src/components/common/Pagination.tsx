import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import Button from "../ui/Button";

import { cn } from "../../utils/cn.utils";

interface PaginationProps {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  pageSizeOptions?: number[];
  disabled?: boolean;
  className?: string;
}

type PageItem = number | "ellipsis";

function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (page <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis", totalPages];
  }

  if (page >= totalPages - 3) {
    return [
      1,
      "ellipsis",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [1, "ellipsis", page - 1, page, page + 1, "ellipsis", totalPages];
}

export default function Pagination({
  page,
  limit,
  total,
  totalPages,
  onPageChange,
  onLimitChange,
  pageSizeOptions = [5, 10, 20, 50],
  disabled = false,
  className,
}: PaginationProps) {
  const start = total === 0 ? 0 : (page - 1) * limit + 1;

  const end = Math.min(page * limit, total);

  const pageItems = getPageItems(page, totalPages);

  const canGoPrevious = !disabled && page > 1;

  const canGoNext = !disabled && page < totalPages;

  const handlePageChange = (nextPage: number) => {
    if (
      disabled ||
      nextPage < 1 ||
      nextPage > totalPages ||
      nextPage === page
    ) {
      return;
    }

    onPageChange(nextPage);
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-4 py-4",
        "lg:flex-row lg:items-center",
        "lg:justify-between",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-4">
        <p className="text-xs text-text-secondary">
          Showing{" "}
          <span className="font-medium text-text-primary">
            {start}–{end}
          </span>{" "}
          of <span className="font-medium text-text-primary">{total}</span>{" "}
          records
        </p>

        {onLimitChange && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-secondary">Rows per page</span>

            <select
              value={limit}
              disabled={disabled}
              aria-label="Rows per page"
              onChange={(event) => onLimitChange(Number(event.target.value))}
              className="h-8 rounded-md border border-border bg-white px-2 text-xs text-text-primary"
            >
              {pageSizeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <nav
        aria-label="Pagination"
        className="flex flex-wrap items-center gap-1"
      >
        <Button
          variant="outline"
          size="icon"
          className="hidden h-8 w-8 sm:inline-flex"
          disabled={!canGoPrevious}
          onClick={() => handlePageChange(1)}
          aria-label="First page"
        >
          <ChevronsLeft size={16} />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          disabled={!canGoPrevious}
          onClick={() => handlePageChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </Button>

        {pageItems.map((item, index) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              className="px-1.5 text-text-muted"
              aria-hidden="true"
            >
              ...
            </span>
          ) : (
            <Button
              key={item}
              variant={item === page ? "primary" : "ghost"}
              size="sm"
              className="h-8 min-w-8 px-2"
              disabled={disabled}
              aria-current={item === page ? "page" : undefined}
              aria-label={`Page ${item}`}
              onClick={() => handlePageChange(item)}
            >
              {item}
            </Button>
          ),
        )}

        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          disabled={!canGoNext}
          onClick={() => handlePageChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="hidden h-8 w-8 sm:inline-flex"
          disabled={!canGoNext}
          onClick={() => handlePageChange(totalPages)}
          aria-label="Last page"
        >
          <ChevronsRight size={16} />
        </Button>
      </nav>
    </div>
  );
}
