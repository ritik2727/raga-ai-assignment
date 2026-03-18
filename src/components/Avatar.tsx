import { getInitials } from '@/utils/helpers'
interface Props { name: string; color: string; size?: 'sm' | 'md' | 'lg' }
const sizes = { sm: 'w-[34px] h-[34px] text-xs', md: 'w-[46px] h-[46px] text-base', lg: 'w-[72px] h-[72px] text-2xl' }
export default function Avatar({ name, color, size = 'md' }: Props) {
  return <div className={`${sizes[size]} rounded-full flex items-center justify-center font-bold text-white flex-shrink-0`} style={{ background: color }}>{getInitials(name)}</div>
}
