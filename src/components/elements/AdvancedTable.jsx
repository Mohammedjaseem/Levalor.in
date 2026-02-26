import { useState, useMemo } from "react";
import {
  Search,
  X,
  CalendarDays,
  Plus,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  SkipBack,
  SkipForward,
  ChevronUp,
  ChevronDown,
  Filter,
} from "lucide-react";

const AdvancedTable = ({
  columns,
  data,
  loading,
  error,
  title,
  description,
  yearFilter,
  onAdd,
  onSearch,
  onClearSearch,
  searchPlaceholder = "Search...",
  searchValue = "",
  emptyState,
  pagination,
  onRowClick,
  hideAddButton = false,
  hideSearch = false,
  additionalFilters,
}) => {
  const [sortConfig, setSortConfig] = useState(null);
  const [showSearch, setShowSearch] = useState(!hideSearch);

  const requestSort = (key) => {
    let direction = "asc";
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === "asc"
    ) {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = useMemo(() => {
    if (!sortConfig) return data;

    return [...data].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig]);

  const handleRowClick = (item) => {
    if (onRowClick) {
      onRowClick(item);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    if (onSearch) {
      onSearch(value);
    }
  };

  const clearSearch = () => {
    if (onSearch) onSearch("");
    if (onClearSearch) onClearSearch();
  };

  const renderCellContent = (column, item, index) => {
    const value = item[column.accessor];

    if (column.accessor === "index") {
      return <span className="text-gray-500">{index + 1}</span>;
    }

    if (column.Cell) {
      return column.Cell({ value, row: item });
    }

    return value || <span className="text-gray-400">--</span>;
  };

  const hasFilters = searchValue || sortConfig;
  const hasData = data?.length > 0;

  return (
    <div className="min-h-screen">
      <div className="max-w-8xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 mb-6 transition-all duration-200">
          {/* Header Section */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Title Section */}
              <div className="flex-1 min-w-0">
                {(title || description) && (
                  <div className="mb-4 lg:mb-0">
                    {title && (
                      <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white truncate">
                        {title}
                      </h2>
                    )}
                    {description && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {description}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Search and Controls Section */}
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                {/* Search Bar - Always Visible */}
                {!hideSearch && (
                  <div className="relative flex-1 lg:flex-none lg:w-80">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder={searchPlaceholder}
                      value={searchValue}
                      onChange={handleSearchChange}
                      className="block w-full pl-10 pr-10 py-2.5 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-600 dark:focus:border-blue-600 transition-all duration-200 shadow-sm"
                    />
                    {searchValue && (
                      <button
                        onClick={clearSearch}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center hover:bg-gray-100 dark:hover:bg-gray-600 rounded-r-xl transition-colors"
                      >
                        <X className="h-4 w-4 text-gray-400 hover:text-gray-500" />
                      </button>
                    )}
                  </div>
                )}

                {/* Additional Action Buttons */}
                <div className="flex items-center gap-2">
                  {yearFilter && (
                    <div className="flex items-center gap-2 bg-white dark:bg-gray-700 px-3 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-600 shadow-xs">
                      <CalendarDays className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {yearFilter}
                      </span>
                    </div>
                  )}

                  {onAdd && !hideAddButton && (
                    <button
                      onClick={onAdd}
                      className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                      <Plus className="w-4 h-4" />
                      Add New
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Additional Filters Section */}
            {additionalFilters && (
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Filter className="w-4 h-4" />
                    <span>Filters</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {additionalFilters}
                  </div>
                </div>
              </div>
            )}
          </div>

          {!loading && (
            <>
              {error && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-800 dark:text-red-200 flex items-center gap-2 mx-6 mt-4">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {hasData ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        {columns.map((column) => (
                          <th
                            key={column.accessor}
                            className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                          >
                            <div
                              className={`flex items-center gap-1 ${
                                column.sortable
                                  ? "hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors p-1 rounded cursor-pointer"
                                  : ""
                              }`}
                              onClick={() =>
                                column.sortable && requestSort(column.accessor)
                              }
                            >
                              {column.Header}
                              {column.sortable && (
                                <div className="flex flex-col items-center justify-center ml-1">
                                  <ChevronUp
                                    className={`w-3 h-3 ${
                                      sortConfig?.key === column.accessor &&
                                      sortConfig?.direction === "asc"
                                        ? "text-blue-500"
                                        : "text-gray-400 dark:text-gray-500"
                                    }`}
                                  />
                                  <ChevronDown
                                    className={`w-3 h-3 ${
                                      sortConfig?.key === column.accessor &&
                                      sortConfig?.direction === "desc"
                                        ? "text-blue-500"
                                        : "text-gray-400 dark:text-gray-500"
                                    }`}
                                  />
                                </div>
                              )}
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {sortedData.map((item, index) => (
                        <tr
                          key={item.id || index}
                          className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150 ${
                            onRowClick ? "cursor-pointer" : ""
                          }`}
                          onClick={() => handleRowClick(item)}
                        >
                          {columns.map((column) => (
                            <td
                              key={`${item.id}-${column.accessor}`}
                              className="px-6 py-4 text-sm text-gray-800 dark:text-gray-200"
                            >
                              {renderCellContent(column, item, index)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center">
                  <div className="max-w-md mx-auto">
                    {emptyState || (
                      <>
                        <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
                          <AlertCircle className="w-10 h-10 text-blue-400 dark:text-gray-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          No data available
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">
                          No items have been added yet
                        </p>
                        {onAdd && !hideAddButton && (
                          <button
                            onClick={onAdd}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                          >
                            <Plus className="w-5 h-5" />
                            Add Item
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}

              {pagination && pagination.totalPages > 1 && (
                <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-3 bg-gray-50 dark:bg-gray-700/50">
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Page{" "}
                    <span className="font-medium">
                      {pagination.currentPage}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium">{pagination.totalPages}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => pagination.onPageChange(1)}
                      disabled={pagination.currentPage === 1}
                      className={`p-2 rounded-md ${
                        pagination.currentPage === 1
                          ? "text-gray-400 dark:text-gray-600 cursor-not-allowed"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                    >
                      <SkipBack className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() =>
                        pagination.onPageChange(
                          Math.max(1, pagination.currentPage - 1)
                        )
                      }
                      disabled={pagination.currentPage === 1}
                      className={`p-2 rounded-md ${
                        pagination.currentPage === 1
                          ? "text-gray-400 dark:text-gray-600 cursor-not-allowed"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-1">
                      {Array.from(
                        { length: Math.min(5, pagination.totalPages) },
                        (_, i) => {
                          let pageNum;
                          if (pagination.totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (pagination.currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (
                            pagination.currentPage >=
                            pagination.totalPages - 2
                          ) {
                            pageNum = pagination.totalPages - 4 + i;
                          } else {
                            pageNum = pagination.currentPage - 2 + i;
                          }

                          return (
                            <button
                              key={pageNum}
                              onClick={() => pagination.onPageChange(pageNum)}
                              className={`w-10 h-10 flex items-center justify-center rounded-md text-sm font-medium ${
                                pagination.currentPage === pageNum
                                  ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white"
                                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        }
                      )}
                    </div>

                    <button
                      onClick={() =>
                        pagination.onPageChange(
                          Math.min(
                            pagination.totalPages,
                            pagination.currentPage + 1
                          )
                        )
                      }
                      disabled={
                        pagination.currentPage === pagination.totalPages
                      }
                      className={`p-2 rounded-md ${
                        pagination.currentPage === pagination.totalPages
                          ? "text-gray-400 dark:text-gray-600 cursor-not-allowed"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() =>
                        pagination.onPageChange(pagination.totalPages)
                      }
                      disabled={
                        pagination.currentPage === pagination.totalPages
                      }
                      className={`p-2 rounded-md ${
                        pagination.currentPage === pagination.totalPages
                          ? "text-gray-400 dark:text-gray-600 cursor-not-allowed"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                    >
                      <SkipForward className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdvancedTable;
