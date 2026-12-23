'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Users, ChevronRight } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import { Team } from '@/types/cricket';
import TeamLogo from '@/components/TeamLogo';

export default function UserTeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeamIdx, setSelectedTeamIdx] = useState<number | null>(null);

  useEffect(() => {
    async function loadTeams() {
      setLoading(true);
      const { data } = await supabase.from('teams').select('*').order('name');
      if (data) {
        setTeams(data);
      }
      setLoading(false);
    }
    loadTeams();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-blue-950 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-blue-600" />
          Participating Teams
        </h1>
        <p className="text-sm text-slate-600">View team logos, player lineups, and squad rosters</p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-500">Loading teams...</div>
      ) : teams.length === 0 ? (
        <div className="bg-white border border-blue-100 rounded-2xl p-12 text-center text-slate-500 shadow-sm">
          No teams registered yet.
        </div>
      ) : (
        <>
          <div className="relative overflow-hidden py-6">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 bg-gradient-to-r from-[#f8fafc]/70 to-transparent sm:w-6" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-4 bg-gradient-to-l from-[#f8fafc]/70 to-transparent sm:w-6" />

            <div
              className={`flex gap-4 ${
                teams.length > 1
                  ? `teams-marquee-track w-max ${
                      selectedTeamIdx !== null ? 'teams-marquee-paused' : ''
                    }`
                  : 'justify-center'
              }`}
            >
              {(teams.length > 1 ? [...teams, ...teams] : teams).map((team, idx) => {
                const isSelected = selectedTeamIdx === idx;
                return (
                  <button
                    type="button"
                    key={`${team.id}-${idx}`}
                    onClick={() => setSelectedTeamIdx(isSelected ? null : idx)}
                    aria-pressed={isSelected}
                    className={`group relative flex w-36 flex-shrink-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border bg-white p-3 transition-all duration-300 sm:w-44 ${
                      isSelected
                        ? 'z-30 scale-125 border-cyan-400 ring-4 ring-cyan-300/60 shadow-[0_0_35px_rgba(34,211,238,0.75)]'
                        : 'border-blue-100 shadow-sm hover:z-20 hover:border-blue-300'
                    }`}
                  >
                    <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl bg-slate-950 sm:h-32 sm:w-32">
                      <TeamLogo
                        name={team.name}
                        shortName={team.short_name}
                        logoUrl={team.logo_url}
                        size={112}
                      />
                      {isSelected && (
                        <div className="logo-shine-sweep pointer-events-none absolute inset-0 z-10 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/75 to-transparent" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {teams.map((team) => (
            <Link
              key={team.id}
              href={`/teams/${team.id}`}
              className="group bg-white border border-blue-100 hover:border-blue-400 rounded-2xl p-5 flex items-center justify-between transition shadow-sm hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <TeamLogo
                  name={team.name}
                  shortName={team.short_name}
                  logoUrl={team.logo_url}
                  size={56}
                />
                <div>
                  <h3 className="font-bold text-blue-950 group-hover:text-blue-600 transition text-base">
                    {team.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs px-2 py-0.5 rounded bg-blue-50 border border-blue-200 font-mono font-bold text-blue-700 flex items-center gap-1">
                      <span>{team.short_name}</span>
                      {team.academic_year && (
                        <span className="text-[11px] text-slate-500 font-sans font-normal">
                          ({team.academic_year})
                        </span>
                      )}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Users className="w-3 h-3 text-blue-500" /> View Squad
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-blue-300 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
            </Link>
          ))}
          </div>

          <style jsx>{`
            .teams-marquee-track {
              animation: teamsMarquee 28s linear infinite;
            }
            .teams-marquee-track:hover,
            .teams-marquee-paused {
              animation-play-state: paused;
            }
            @keyframes teamsMarquee {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            .logo-shine-sweep {
              animation: logoShine 1.4s ease-in-out infinite;
            }
            @keyframes logoShine {
              0% {
                transform: translateX(-150%) skewX(-20deg);
              }
              60%,
              100% {
                transform: translateX(180%) skewX(-20deg);
              }
            }
          `}</style>
        </>
      )}
    </div>
  );
}
