import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { programs, batchYears, employmentStatuses } from '@/data/mockData';
import { Search, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export interface FilterState {
  program: string;
  batchYear: string;
  employmentStatus: string;
  search: string;
}

interface GlobalFilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  showEmployment?: boolean;
  programOptions?: string[];
  batchYearOptions?: Array<string | number>;
  employmentOptions?: string[];
}

const defaultFilters: FilterState = { program: '', batchYear: '', employmentStatus: '', search: '' };
const parseProgramSelection = (value: string) =>
  String(value || '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);

const serializeProgramSelection = (values: string[]) =>
  Array.from(new Set(values.map((entry) => entry.trim()).filter(Boolean))).join(',');

export function GlobalFilterBar({
  filters,
  onFiltersChange,
  showEmployment = true,
  programOptions = programs,
  batchYearOptions = batchYears,
  employmentOptions = employmentStatuses
}: GlobalFilterBarProps) {
  const [expanded, setExpanded] = useState(false);
  const hasFilters = filters.program || filters.batchYear || filters.employmentStatus || filters.search;
  const selectedPrograms = parseProgramSelection(filters.program);

  const toggleProgramSelection = (program: string) => {
    const hasProgram = selectedPrograms.includes(program);
    const next = hasProgram
      ? selectedPrograms.filter((item) => item !== program)
      : [...selectedPrograms, program];
    onFiltersChange({ ...filters, program: serializeProgramSelection(next) });
  };

  return (
    <div className="glass-card p-4 mb-6">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={filters.search}
            onChange={e => onFiltersChange({ ...filters, search: e.target.value })}
            className="pl-9"
          />
        </div>
        <Button variant="outline" size="sm" onClick={() => setExpanded(!expanded)} className="gap-2">
          <Filter className="h-4 w-4" />
          {expanded ? 'Hide Filters' : 'Show Filters'}
        </Button>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={() => onFiltersChange(defaultFilters)} className="gap-1 text-destructive">
            <X className="h-4 w-4" /> Clear
          </Button>
        )}
      </div>
      {expanded && (
        <div className="flex gap-3 mt-3 flex-wrap animate-fade-in">
          <div className="w-full min-w-[240px] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Programs</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onFiltersChange({ ...filters, program: '' })}
                className="h-7 px-2 text-xs"
              >
                All
              </Button>
            </div>
            <div className="max-h-36 overflow-auto rounded-md border p-2 space-y-1">
              {programOptions.map((program) => {
                const isSelected = selectedPrograms.includes(program);
                return (
                  <button
                    type="button"
                    key={program}
                    onClick={() => toggleProgramSelection(program)}
                    className={`w-full text-left rounded px-2 py-1 text-sm transition-colors ${
                      isSelected
                        ? 'bg-primary/15 text-primary font-medium'
                        : 'hover:bg-muted'
                    }`}
                  >
                    {program}
                  </button>
                );
              })}
            </div>
            {selectedPrograms.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {selectedPrograms.map((program) => (
                  <span key={program} className="text-xs rounded bg-primary/10 text-primary px-2 py-0.5">
                    {program}
                  </span>
                ))}
              </div>
            )}
          </div>
          <Select value={filters.batchYear} onValueChange={v => onFiltersChange({ ...filters, batchYear: v })}>
            <SelectTrigger className="w-[150px]"><SelectValue placeholder="All Years" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              {batchYearOptions.map((y) => <SelectItem key={String(y)} value={String(y)}>{y}</SelectItem>)}
            </SelectContent>
          </Select>
          {showEmployment && (
            <Select value={filters.employmentStatus} onValueChange={v => onFiltersChange({ ...filters, employmentStatus: v })}>
              <SelectTrigger className="w-[180px]"><SelectValue placeholder="All Statuses" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {employmentOptions.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
        </div>
      )}
    </div>
  );
}

export { defaultFilters };
