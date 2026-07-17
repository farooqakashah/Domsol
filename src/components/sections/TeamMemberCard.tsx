import Image from 'next/image';
import type { TeamMember } from '@/types/content';

export function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="rounded-card border border-sand-200 p-6">
      <div className="relative mb-6 h-80 w-full overflow-hidden rounded-[28px] sm:h-[22rem] lg:h-[28rem]">
        <Image src={member.photo} alt={member.name} fill className="object-cover object-center transition duration-500 hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
      </div>
      <p className="text-xs uppercase tracking-wide text-clay-600">{member.role}</p>
      <h3 className="mt-1 font-display text-xl text-ink-950">{member.name}</h3>
      <p className="mt-2 italic text-ink-500">&ldquo;{member.quote}&rdquo;</p>
      <p className="mt-3 text-sm text-ink-700">{member.bio}</p>
      <ul className="mt-4 space-y-2 text-sm text-ink-700">
        {member.responsibilities.map((item) => (
          <li key={item} className="border-t border-sand-200 pt-2 first:border-t-0 first:pt-0">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
