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
    <div className="suite-bar-wrap">
      <div className="suite-bar">
        <a
          href={portalUrl}
          className="suite-brand"
          title="Return to Low-Level Labs Home"
        >
          <span>LOW-LEVEL-LABS.ORG</span>
          <span className="suite-hex">
            6D 65 6C 74 69 6E 67 5F 72 65 61 6C 69 74 79
          </span>
        </a>
        <nav className="suite-links" aria-label="Low-Level Labs Suite">
          <a href={portalUrl} className="suite-link">
            Audit Engine
          </a>
          <a href={aslrUrl} className="suite-link">
            ASLR Lab
          </a>
          <span className="suite-link active" aria-current="page">
            &bull; KASLR Lab
          </span>
          <a href={ebpfUrl} className="suite-link">
            eBPF &amp; XDP Lab
          </a>
          <a href={fwlabUrl} className="suite-link">
            Firmware Lab
          </a>
          <a href={uarchUrl} className="suite-link">
            uArch &amp; JIT
          </a>
          <a href={researchUrl} className="suite-link">
            Research
          </a>
          <a href={writeupUrl} className="suite-link">
            Writeup
          </a>
        </nav>
        <a
          href={contactUrl}
          className="suite-author"
          title="Contact & Author Profile"
        >
          by <strong>the 0utspoken</strong>
        </a>
      </div>
    </div>
  );
};
