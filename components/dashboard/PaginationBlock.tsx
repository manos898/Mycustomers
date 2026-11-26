import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type PaginationBlockProps = {
  totalPages: number;
  currentPage: number;
};

export default function PaginationBlock({
  totalPages,
  currentPage,
}: PaginationBlockProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="border-t border-slate-200 px-5 py-4">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={
                currentPage > 1
                  ? `/admin/clients?page=${currentPage - 1}`
                  : `/admin/clients?page=1`
              }
              aria-disabled={currentPage === 1}
              className={
                currentPage === 1
                  ? "pointer-events-none opacity-50"
                  : undefined
              }
            />
          </PaginationItem>

          {Array.from({ length: totalPages }).map((_, index) => {
            const pageNumber = index + 1;

            return (
              <PaginationItem key={pageNumber}>
                <PaginationLink
                  href={`/admin/clients?page=${pageNumber}`}
                  isActive={pageNumber === currentPage}
                >
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            );
          })}

          <PaginationItem>
            <PaginationNext
              href={
                currentPage < totalPages
                  ? `/admin/clients?page=${currentPage + 1}`
                  : `/admin/clients?page=${totalPages}`
              }
              aria-disabled={currentPage === totalPages}
              className={
                currentPage === totalPages
                  ? "pointer-events-none opacity-50"
                  : undefined
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}