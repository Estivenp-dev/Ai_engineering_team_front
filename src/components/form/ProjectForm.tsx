import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

const schema = z.object({
  idea: z
    .string()
    .min(20, 'Describe la idea con al menos 20 caracteres')
    .max(2000, 'Máximo 2000 caracteres'),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  onSubmit: (idea: string) => void;
  isLoading?: boolean;
}

export function ProjectForm({ onSubmit, isLoading }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const charCount = watch('idea')?.length ?? 0;

  return (
    <form onSubmit={handleSubmit((v) => onSubmit(v.idea))} className="space-y-4">
      <div className="space-y-2">
        <Textarea
          {...register('idea')}
          placeholder="Describe tu idea de proyecto de software. Por ejemplo: 'Sistema de e-commerce B2B con catálogo dinámico, integración con ERP SAP, pagos con Stripe y panel de administración para gestión de inventario en tiempo real...'"
          className="min-h-40 resize-none text-sm leading-relaxed"
          disabled={isLoading}
        />
        <div className="flex items-center justify-between">
          {errors.idea ? (
            <p className="text-xs text-destructive">{errors.idea.message}</p>
          ) : (
            <p className="text-xs text-muted-foreground">
              Sé específico: tipo de sistema, usuarios, integraciones, escala esperada.
            </p>
          )}
          <span className="text-xs text-muted-foreground tabular-nums">{charCount}/2000</span>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full gap-2" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Analizando…
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Analizar proyecto
          </>
        )}
      </Button>
    </form>
  );
}
