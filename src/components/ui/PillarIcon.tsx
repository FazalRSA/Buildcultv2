import { Boxes, GraduationCap, MousePointerClick, ShieldCheck, Users, Workflow } from 'lucide-react';
import type { PillarIcon as PillarIconName } from '../../content/types';

const ICONS = { ShieldCheck, Workflow, MousePointerClick, Boxes, Users, GraduationCap } as const;

/** The icon a service names in its data. Decoration only: the service's name is always beside it. */
export function PillarIcon({ name, className = 'size-5' }: { name: PillarIconName; className?: string }) {
  const Icon = ICONS[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.75} />;
}
