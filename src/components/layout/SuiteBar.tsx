import React from 'react';

export const SuiteBar: React.FC = () => {
  const isSuite = import.meta.env.BASE_URL.startsWith('/labs/');
  const portalUrl = isSuite ? '/' : 'https://low-level-labs.org/';
  const aslrUrl = isSuite ? '/labs/aslr/' : 'https://low-level-labs.org/labs/aslr/';
  const ebpfUrl = isSuite ? '/labs/ebpf/' : 'https://low-level-labs.org/labs/ebpf/';
  const fwlabUrl = isSuite ? '/labs/fwlab/' : 'https://low-level-labs.org/labs/fwlab/';
  const uarchUrl = isSuite ? '/labs/uarch/' : 'https://low-level-labs.org/labs/uarch/';
  const researchUrl = isSuite ? '/research/' : 'https://low-level-labs.org/research/';
  const writeupUrl = isSuite ? '/writeups/tls-serverhello/' : 'https://low-level-labs.org/writeups/tls-serverhello/';
  const contactUrl = `${portalUrl}#contact`;

  return (
    <div className="max-w-[1380px] w-full mx-auto px-[10px] pt-[10px] md:px-5 md:pt-[18px]">
      <div className="bg-[rgba(9,14,24,0.92)] border border-[#1a2538] rounded-[10px] px-[10px] py-[7px] md:px-[14px] md:py-[6px] mb-[10px] flex items-center justify-between flex-wrap gap-[6px] md:gap-2 font-mono text-[0.71rem] text-[#8fa3bc]">
        <a
          href={portalUrl}
          className="flex flex-col leading-[1.15] text-inherit hover:opacity-85 transition-opacity"
          title="Return to Low-Level Labs Home"
        >
          <span>LOW-LEVEL-LABS.ORG</span>
          <span className="text-[0.58rem] tracking-[0.08em] text-[rgba(143,163,188,0.62)] mt-[2px]">
            6D 65 6C 74 69 6E 67 5F 72 65 61 6C 69 74 79
          </span>
        </a>
        <nav
          className="flex items-center gap-[6px] flex-nowrap md:flex-wrap w-full md:w-auto max-w-full overflow-x-auto md:overflow-visible pb-[2px] md:pb-0"
          aria-label="Low-Level Labs Suite"
        >
          <a
            href={portalUrl}
            className="px-[9px] py-[3px] rounded-full border border-transparent hover:border-[#223047] hover:bg-white/[0.03] hover:text-[#eef4fb] transition-all shrink-0 whitespace-nowrap"
          >
            Audit Engine
          </a>
          <a
            href={aslrUrl}
            className="px-[9px] py-[3px] rounded-full border border-transparent hover:border-[#223047] hover:bg-white/[0.03] hover:text-[#eef4fb] transition-all shrink-0 whitespace-nowrap"
          >
            ASLR Lab
          </a>
          <span
            className="px-[9px] py-[3px] rounded-full border border-[rgba(56,189,248,0.5)] bg-[rgba(56,189,248,0.14)] text-[#e0f2fe] font-bold shrink-0 whitespace-nowrap"
            aria-current="page"
          >
            &bull; KASLR Lab
          </span>
          <a
            href={ebpfUrl}
            className="px-[9px] py-[3px] rounded-full border border-transparent hover:border-[#223047] hover:bg-white/[0.03] hover:text-[#eef4fb] transition-all shrink-0 whitespace-nowrap"
          >
            eBPF &amp; XDP Lab
          </a>
          <a
            href={fwlabUrl}
            className="px-[9px] py-[3px] rounded-full border border-transparent hover:border-[#223047] hover:bg-white/[0.03] hover:text-[#eef4fb] transition-all shrink-0 whitespace-nowrap"
          >
            Firmware Lab
          </a>
          <a
            href={uarchUrl}
            className="px-[9px] py-[3px] rounded-full border border-transparent hover:border-[#223047] hover:bg-white/[0.03] hover:text-[#eef4fb] transition-all shrink-0 whitespace-nowrap"
          >
            uArch &amp; JIT
          </a>
          <a
            href={researchUrl}
            className="px-[9px] py-[3px] rounded-full border border-transparent hover:border-[#223047] hover:bg-white/[0.03] hover:text-[#eef4fb] transition-all shrink-0 whitespace-nowrap"
          >
            Research
          </a>
          <a
            href={writeupUrl}
            className="px-[9px] py-[3px] rounded-full border border-transparent hover:border-[#223047] hover:bg-white/[0.03] hover:text-[#eef4fb] transition-all shrink-0 whitespace-nowrap"
          >
            Writeup
          </a>
        </nav>
        <a
          href={contactUrl}
          className="inline-block px-2 py-[2px] rounded-full border border-transparent text-[#8fa3bc] hover:text-[#eef4fb] hover:border-[rgba(56,189,248,0.45)] hover:bg-[rgba(56,189,248,0.1)] transition-all"
          title="Contact & Author Profile"
        >
          by{' '}
          <strong className="text-[#eef4fb] underline decoration-[rgba(56,189,248,0.55)] underline-offset-2">
            the 0utspoken
          </strong>
        </a>
      </div>
    </div>
  );
};
