import { TicketIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';

export default function AppLogo() {
  return (
    <div
      className={`${lusitana.className} flex flex-row items-center gap-2 leading-none text-white`}
    >
      <TicketIcon className="h-10 w-10" />
      <p className="text-[28px] md:text-[32px]">Graduation Ticketing</p>
    </div>
  );
}
