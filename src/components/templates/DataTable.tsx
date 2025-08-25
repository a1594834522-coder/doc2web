import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Filter, Download, RefreshCw, MoreHorizontal, LucideIcon } from "lucide-react";

interface Column {
  id: string;
  label: string;
  key: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: string;
  render?: (value: any, row: any) => React.ReactNode;
  align?: "left" | "center" | "right";
}

interface TableAction {
  label: string;
  icon?: LucideIcon;
  variant?: "default" | "outline" | "destructive";
  onClick: (selectedRows: any[]) => void;
  disabled?: boolean;
  requireSelection?: boolean;
}

export interface DataTableProps {
  title?: string;
  data: any[];
  columns: Column[];
  actions?: TableAction[];
  rowActions?: Array<{
    label: string;
    icon?: LucideIcon;
    variant?: "default" | "outline" | "destructive";
    onClick: (row: any) => void;
    show?: (row: any) => boolean;
  }>;
  searchable?: boolean;
  filterable?: boolean;
  selectable?: boolean;
  pagination?: {
    pageSize: number;
    showSizeSelector?: boolean;
  };
  sortable?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  onRefresh?: () => void;
  onRowClick?: (row: any) => void;
  getRowKey?: (row: any, index?: number) => string | number;
  getRowStatus?: (row: any) => {
    color: string;
    text: string;
  };
}

export const DataTable = ({
  title,
  data,
  columns,
  actions = [],
  rowActions = [],
  searchable = true,
  filterable = true,
  selectable = false,
  pagination = { pageSize: 10, showSizeSelector: true },
  sortable = true,
  loading = false,
  emptyMessage = "暂无数据",
  onRefresh,
  onRowClick,
  getRowKey = (row, index) => row.id || index || 0,
  getRowStatus
}: DataTableProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<string | number>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(pagination.pageSize);
  const [filters, setFilters] = useState<Record<string, string>>({});

  // Filter and sort data
  const processedData = data
    .filter(row => {
      // Text search
      if (searchTerm) {
        const searchableText = columns
          .map(col => String(row[col.key] || ""))
          .join(" ")
          .toLowerCase();
        if (!searchableText.includes(searchTerm.toLowerCase())) {
          return false;
        }
      }
      
      // Column filters
      for (const [filterKey, filterValue] of Object.entries(filters)) {
        if (filterValue && String(row[filterKey]) !== filterValue) {
          return false;
        }
      }
      
      return true;
    })
    .sort((a, b) => {
      if (!sortConfig) return 0;
      
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

  // Pagination
  const totalPages = Math.ceil(processedData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = processedData.slice(startIndex, startIndex + pageSize);

  const handleSort = (columnKey: string) => {
    if (!sortable) return;
    
    setSortConfig(prev => ({
      key: columnKey,
      direction: prev?.key === columnKey && prev.direction === "asc" ? "desc" : "asc"
    }));
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allKeys = paginatedData.map(row => getRowKey(row));
      setSelectedRows(new Set(allKeys));
    } else {
      setSelectedRows(new Set());
    }
  };

  const handleSelectRow = (rowKey: string | number, checked: boolean) => {
    const newSelected = new Set(selectedRows);
    if (checked) {
      newSelected.add(rowKey);
    } else {
      newSelected.delete(rowKey);
    }
    setSelectedRows(newSelected);
  };

  const getSelectedRowsData = () => {
    return paginatedData.filter(row => selectedRows.has(getRowKey(row)));
  };

  const renderCell = (column: Column, row: any) => {
    const value = row[column.key];
    
    if (column.render) {
      return column.render(value, row);
    }
    
    return value;
  };

  const getFilterOptions = (columnKey: string) => {
    const uniqueValues = [...new Set(data.map(row => row[columnKey]))];
    return uniqueValues.filter(value => value != null);
  };

  return (
    <Card className="bg-card border-border shadow-card">
      {(title || actions.length > 0 || searchable || onRefresh) && (
        <CardHeader>
          <div className="flex items-center justify-between">
            {title && <CardTitle>{title}</CardTitle>}
            
            <div className="flex items-center space-x-2">
              {searchable && (
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="搜索..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-64"
                  />
                </div>
              )}
              
              {onRefresh && (
                <Button variant="outline" size="sm" onClick={onRefresh}>
                  <RefreshCw className="h-4 w-4" />
                </Button>
              )}
              
              {actions.map((action) => {
                const ActionIcon = action.icon;
                const selectedData = getSelectedRowsData();
                const disabled = action.disabled || (action.requireSelection && selectedData.length === 0);
                
                return (
                  <Button
                    key={action.label}
                    variant={action.variant || "outline"}
                    size="sm"
                    disabled={disabled}
                    onClick={() => action.onClick(selectedData)}
                  >
                    {ActionIcon && <ActionIcon className="h-4 w-4 mr-1" />}
                    {action.label}
                  </Button>
                );
              })}
            </div>
          </div>
          
          {/* Filters */}
          {filterable && (
            <div className="flex items-center space-x-2 mt-4">
              <Filter className="h-4 w-4 text-muted-foreground" />
              {columns.filter(col => col.filterable).map((column) => (
                <Select
                  key={column.id}
                  value={filters[column.key] || ""}
                  onValueChange={(value) => setFilters(prev => ({ ...prev, [column.key]: value }))}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder={`筛选${column.label}`} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">全部</SelectItem>
                    {getFilterOptions(column.key).map((option) => (
                      <SelectItem key={String(option)} value={String(option)}>
                        {String(option)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ))}
            </div>
          )}
        </CardHeader>
      )}
      
      <CardContent>
        {loading ? (
          <div className="text-center py-8">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2" />
            <p className="text-muted-foreground">加载中...</p>
          </div>
        ) : (
          <>
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    {selectable && (
                      <th className="text-left p-2 w-12">
                        <Checkbox
                          checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                          onCheckedChange={handleSelectAll}
                        />
                      </th>
                    )}
                    {columns.map((column) => (
                      <th
                        key={column.id}
                        className={`p-2 text-${column.align || "left"} ${column.width || ""}`}
                      >
                        <div
                          className={`flex items-center space-x-1 ${
                            sortable && column.sortable !== false ? "cursor-pointer hover:text-primary" : ""
                          }`}
                          onClick={() => column.sortable !== false && handleSort(column.key)}
                        >
                          <span className="font-medium">{column.label}</span>
                          {sortConfig?.key === column.key && (
                            <span className="text-xs">
                              {sortConfig.direction === "asc" ? "↑" : "↓"}
                            </span>
                          )}
                        </div>
                      </th>
                    ))}
                    {rowActions.length > 0 && (
                      <th className="text-right p-2 w-16">操作</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((row, index) => {
                    const rowKey = getRowKey(row, index);
                    const isSelected = selectedRows.has(rowKey);
                    const rowStatus = getRowStatus?.(row);
                    
                    return (
                      <tr
                        key={rowKey}
                        className={`border-b hover:bg-secondary/50 transition-colors ${
                          onRowClick ? "cursor-pointer" : ""
                        } ${isSelected ? "bg-primary/10" : ""}`}
                        onClick={() => onRowClick?.(row)}
                      >
                        {selectable && (
                          <td className="p-2">
                            <Checkbox
                              checked={isSelected}
                              onCheckedChange={(checked) => handleSelectRow(rowKey, !!checked)}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </td>
                        )}
                        {columns.map((column) => (
                          <td
                            key={column.id}
                            className={`p-2 text-${column.align || "left"}`}
                          >
                            {renderCell(column, row)}
                          </td>
                        ))}
                        {rowActions.length > 0 && (
                          <td className="p-2 text-right">
                            <div className="flex items-center justify-end space-x-1">
                              {rowActions
                                .filter(action => !action.show || action.show(row))
                                .map((action) => {
                                  const ActionIcon = action.icon || MoreHorizontal;
                                  return (
                                    <Button
                                      key={action.label}
                                      variant={action.variant || "outline"}
                                      size="sm"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        action.onClick(row);
                                      }}
                                    >
                                      <ActionIcon className="h-3 w-3" />
                                    </Button>
                                  );
                                })
                              }
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            
            {/* Empty State */}
            {paginatedData.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                {emptyMessage}
              </div>
            )}
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">
                    显示 {startIndex + 1}-{Math.min(startIndex + pageSize, processedData.length)} 条，
                    共 {processedData.length} 条
                  </span>
                  {pagination.showSizeSelector && (
                    <Select value={String(pageSize)} onValueChange={(value) => setPageSize(Number(value))}>
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[10, 20, 50, 100].map(size => (
                          <SelectItem key={size} value={String(size)}>{size}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}
                  >
                    上一页
                  </Button>
                  <span className="text-sm">
                    {currentPage} / {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                  >
                    下一页
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};