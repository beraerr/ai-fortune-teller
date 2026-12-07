/**
 * Decorative certificate card (DEMO CONTENT — Helena is a fictional character;
 * issuers are fictional and do not refer to real organisations).
 */
export interface CertificateData {
  title: string;
  course: string;
  issuer: string;
  place: string;
  year: string;
  number: string;
}

export default function Certificate({ cert }: { cert: CertificateData }) {
  return (
    <figure className="group relative rounded-lg bg-[#fbf7ee] p-2 shadow-xl shadow-slate-900/10 ring-1 ring-amber-900/10 transition-transform duration-500 hover:-translate-y-1 hover:rotate-[0.4deg]">
      {/* double border */}
      <div className="relative rounded border-[3px] border-[#1e2a4a] p-1">
        <div className="relative rounded-sm border border-amber-600/60 px-5 py-6 text-center overflow-hidden">
          {/* corner ornaments */}
          {['top-1 left-1', 'top-1 right-1 rotate-90', 'bottom-1 right-1 rotate-180', 'bottom-1 left-1 -rotate-90'].map((pos) => (
            <svg key={pos} className={`absolute w-6 h-6 text-amber-600/70 ${pos}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M2 14 Q2 2 14 2" />
              <path d="M6 14 Q6 6 14 6" />
              <circle cx="3" cy="3" r="1.2" fill="currentColor" />
            </svg>
          ))}

          {/* seal */}
          <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 shadow-inner flex items-center justify-center ring-2 ring-amber-300/60">
            <span className="text-[#1e2a4a] text-xl leading-none">✶</span>
          </div>

          <p className="text-[9px] tracking-[0.3em] text-[#1e2a4a]/70 uppercase">{cert.issuer}</p>
          <p className="font-playfair text-lg text-amber-700 tracking-wide mt-2">{cert.title}</p>
          <p className="text-[10px] italic text-slate-500 mt-2">niniejszym zaświadcza się, że</p>
          <p className="font-playfair italic text-2xl text-[#1e2a4a] my-1">Helena Nowak</p>
          <p className="text-[10px] text-slate-500">ukończyła z wyróżnieniem</p>
          <p className="font-playfair text-sm text-[#1e2a4a] mt-1 leading-snug">{cert.course}</p>

          <div className="mt-5 flex items-end justify-between text-[9px] text-slate-500">
            <span className="text-left">
              {cert.place}, {cert.year}
            </span>
            <span className="font-playfair italic text-[13px] text-[#1e2a4a]/80 border-t border-slate-300 pt-0.5 px-2">✦ ✦ ✦</span>
            <span className="text-right">nr {cert.number}</span>
          </div>
        </div>
      </div>
    </figure>
  );
}
