'use client';

import type React from 'react';
import { useState } from 'react';
import { ArrowLeftRight, X } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ComponentLayout } from '@/components/component-layout';

interface Invoice {
  invoice: string;
  paymentStatus: string;
  totalAmount: string;
  paymentMethod: string;
}

const initialInvoices: Invoice[] = [
  { invoice: 'INV001', paymentStatus: 'Paid', totalAmount: '$250.00', paymentMethod: 'Credit Card' },
  { invoice: 'INV002', paymentStatus: 'Pending', totalAmount: '$150.00', paymentMethod: 'PayPal' },
  { invoice: 'INV003', paymentStatus: 'Unpaid', totalAmount: '$350.00', paymentMethod: 'Bank Transfer' },
  { invoice: 'INV004', paymentStatus: 'Paid', totalAmount: '$450.00', paymentMethod: 'Credit Card' },
  { invoice: 'INV005', paymentStatus: 'Paid', totalAmount: '$550.00', paymentMethod: 'PayPal' },
  { invoice: 'INV006', paymentStatus: 'Pending', totalAmount: '$200.00', paymentMethod: 'Bank Transfer' },
  { invoice: 'INV007', paymentStatus: 'Unpaid', totalAmount: '$300.00', paymentMethod: 'Credit Card' },
];

export default function TablesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [sortColumn, setSortColumn] = useState<keyof Invoice | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const handleSort = (column: keyof Invoice) => {
    const nextDirection = column === sortColumn && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortColumn(column);
    setSortDirection(nextDirection);

    const sortedInvoices = [...invoices].sort((a, b) => {
      if (a[column] < b[column]) return nextDirection === 'asc' ? -1 : 1;
      if (a[column] > b[column]) return nextDirection === 'asc' ? 1 : -1;
      return 0;
    });

    setInvoices(sortedInvoices);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const filteredInvoices = invoices.filter((invoice) =>
    Object.values(invoice).some((value) =>
      value.toLowerCase().includes(searchTerm.toLowerCase()),
    ),
  );

  const handleRowSelect = (invoice: string) => {
    setSelectedRows((prev) =>
      prev.includes(invoice) ? prev.filter((row) => row !== invoice) : [...prev, invoice],
    );
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  return (
    <ComponentLayout
      category="Data"
      goal="Search, sort, and select invoice rows, and verify the empty state when no rows match."
    >
      <h1 className="text-3xl font-bold mb-6" data-testid="page-title">
        Tables
      </h1>

      <div className="space-y-4" data-testid="tables-container">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row gap-2 sm:items-center flex-1">
            <Input
              placeholder="Search invoices..."
              aria-label="Search invoices"
              value={searchTerm}
              onChange={handleSearch}
              className="sm:max-w-sm"
              data-testid="search-input"
            />
            {searchTerm && (
              <Button
                type="button"
                variant="outline"
                onClick={handleClearSearch}
                className="w-full sm:w-auto"
                data-testid="table-clear-button"
              >
                <X className="h-4 w-4" />
                Clear search
              </Button>
            )}
          </div>
          <p className="text-sm text-muted-foreground" role="status" aria-live="polite" data-testid="table-result-count">
            Showing {filteredInvoices.length} of {invoices.length} invoices
          </p>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-muted-foreground md:hidden" data-testid="table-scroll-hint">
          <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
          Scroll horizontally to view Method and Amount columns.
        </p>

        <Table scrollLabel="Invoices table" className="min-w-[600px]" data-testid="data-table">
          <TableCaption data-testid="table-caption">
            {filteredInvoices.length > 0
              ? `Showing ${filteredInvoices.length} of ${invoices.length} recent invoices.`
              : 'No invoices match the current filter.'}
          </TableCaption>
          <TableHeader>
            <TableRow data-testid="table-header-row">
              <TableHead className="w-[80px]">Select</TableHead>
              <TableHead className="w-[120px] sticky left-0 bg-card z-10">
                <Button variant="ghost" size="sm" onClick={() => handleSort('invoice')} data-testid="sort-invoice-button">
                  Invoice
                </Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" size="sm" onClick={() => handleSort('paymentStatus')} data-testid="sort-status-button">
                  Status
                </Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" size="sm" onClick={() => handleSort('paymentMethod')} data-testid="sort-method-button">
                  Method
                </Button>
              </TableHead>
              <TableHead className="text-right">
                <Button variant="ghost" size="sm" onClick={() => handleSort('totalAmount')} data-testid="sort-amount-button">
                  Amount
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-testid="table-body">
            {filteredInvoices.length === 0 ? (
              <TableRow data-testid="table-empty">
                <TableCell colSpan={5} className="py-10 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <p className="text-sm font-medium text-foreground">No invoices match</p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleClearSearch}
                      data-testid="table-empty-clear-button"
                    >
                      Clear search
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredInvoices.map((invoice) => (
                <TableRow key={invoice.invoice} data-testid={`table-row-${invoice.invoice}`}>
                  <TableCell>
                    <input
                      type="checkbox"
                      aria-label={`Select ${invoice.invoice}`}
                      checked={selectedRows.includes(invoice.invoice)}
                      onChange={() => handleRowSelect(invoice.invoice)}
                      data-testid={`row-checkbox-${invoice.invoice}`}
                    />
                  </TableCell>
                  <TableCell
                    className="font-medium sticky left-0 bg-card z-10"
                    data-testid={`cell-invoice-${invoice.invoice}`}
                  >
                    {invoice.invoice}
                  </TableCell>
                  <TableCell data-testid={`cell-status-${invoice.invoice}`}>
                    {invoice.paymentStatus}
                  </TableCell>
                  <TableCell data-testid={`cell-method-${invoice.invoice}`}>
                    {invoice.paymentMethod}
                  </TableCell>
                  <TableCell className="text-right" data-testid={`cell-amount-${invoice.invoice}`}>
                    {invoice.totalAmount}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <div className="rounded-lg border border-border bg-card/50 p-4 space-y-1 text-sm" data-testid="table-state">
          <h2 className="text-base font-semibold mb-2">Table Interactions</h2>
          <p data-testid="sort-column">Sort Column: {sortColumn || 'None'}</p>
          <p data-testid="sort-direction">Sort Direction: {sortDirection}</p>
          <p data-testid="search-term">Search Term: {searchTerm || 'None'}</p>
          <p data-testid="selected-rows">Selected Rows: {selectedRows.join(', ') || 'None'}</p>
        </div>
      </div>
    </ComponentLayout>
  );
}
