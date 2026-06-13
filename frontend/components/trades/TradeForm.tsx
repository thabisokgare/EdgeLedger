'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Trade } from '@/lib/types';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';

const tradeSchema = z.object({
  symbol: z.string().min(1, 'Symbol is required'),
  direction: z.enum(['BUY', 'SELL']),
  entryPrice: z.number().min(0, 'Entry price must be positive'),
  exitPrice: z.number().optional(),
  entryDate: z.string().min(1, 'Entry date is required'),
  exitDate: z.string().optional(),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  notes: z.string().optional(),
});

type TradeFormData = z.infer<typeof tradeSchema>;

interface TradeFormProps {
  trade?: Trade;
  onSubmit: (data: TradeFormData) => Promise<void>;
  isLoading?: boolean;
}

export default function TradeForm({ trade, onSubmit, isLoading = false }: TradeFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TradeFormData>({
    resolver: zodResolver(tradeSchema),
    defaultValues: trade ? {
      symbol: trade.symbol,
      direction: trade.direction,
      entryPrice: trade.entryPrice,
      exitPrice: trade.exitPrice,
      entryDate: trade.entryDate.split('T')[0],
      exitDate: trade.exitDate?.split('T')[0],
      quantity: trade.quantity,
      notes: trade.notes,
    } : {},
  });

  const handleFormSubmit = async (data: TradeFormData) => {
    setSubmitError(null);
    try {
      await onSubmit(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to submit trade';
      setSubmitError(message);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {submitError && (
        <div className="p-4 rounded-lg bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 text-danger-800 dark:text-danger-200">
          {submitError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Symbol"
          placeholder="e.g., EURUSD"
          {...register('symbol')}
          error={errors.symbol?.message}
          required
        />
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Direction <span className="text-danger-500">*</span>
          </label>
          <select
            {...register('direction')}
            className="w-full rounded-base border border-slate-300 px-3 py-2 text-base dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="BUY">BUY</option>
            <option value="SELL">SELL</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          label="Entry Price"
          type="number"
          step="0.0001"
          placeholder="0.00"
          {...register('entryPrice', { valueAsNumber: true })}
          error={errors.entryPrice?.message}
          required
        />
        <Input
          label="Exit Price"
          type="number"
          step="0.0001"
          placeholder="0.00"
          {...register('exitPrice', { valueAsNumber: true })}
          error={errors.exitPrice?.message}
        />
        <Input
          label="Quantity"
          type="number"
          step="0.01"
          placeholder="1.00"
          {...register('quantity', { valueAsNumber: true })}
          error={errors.quantity?.message}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Entry Date"
          type="date"
          {...register('entryDate')}
          error={errors.entryDate?.message}
          required
        />
        <Input
          label="Exit Date"
          type="date"
          {...register('exitDate')}
          error={errors.exitDate?.message}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Notes
        </label>
        <textarea
          {...register('notes')}
          placeholder="Trade analysis, setups, mistakes..."
          rows={4}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-base placeholder-slate-400 transition-colors duration-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500"
        />
      </div>

      <div className="flex gap-3 justify-end">
        <Button variant="secondary" type="button">
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {trade ? 'Update Trade' : 'Add Trade'}
        </Button>
      </div>
    </form>
  );
}
