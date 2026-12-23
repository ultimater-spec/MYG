import { Badge } from '@/components/ui/Badge';
import type { ProductCondition, RefurbishedGrade } from '@/types/product';

interface ConditionBadgeProps {
  condition: ProductCondition;
  grade?: RefurbishedGrade;
}

const labelMap: Record<ProductCondition, string> = {
  new: 'New Sealed',
  refurbished: 'Refurbished',
  luxury: 'Authentic',
  accessory: 'Essential',
  service: 'Lab Service',
};

export function ConditionBadge({ condition, grade }: ConditionBadgeProps) {
  if (condition === 'refurbished' && grade) {
    return <Badge variant="orange">Grade {grade}</Badge>;
  }

  return (
    <Badge variant={condition === 'new' ? 'dark' : condition === 'service' ? 'orange' : 'default'}>
      {labelMap[condition]}
    </Badge>
  );
}

