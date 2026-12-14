import { useMemo } from 'react';

export default function useSzures(bejegyzesek, kereses, szuro) {
  const lathato = useMemo(() => {
    const kifejezes = kereses.trim().toLowerCase();
    return bejegyzesek.filter((b) => {
      const talalat = b.cim.toLowerCase().includes(kifejezes) || b.hely.toLowerCase().includes(kifejezes);
      const szuroOk =
        szuro === 'osszes' || (szuro === 'kedvenc' && b.kedvenc) || (szuro === 'nemkedvenc' && !b.kedvenc);
      return talalat && szuroOk;
    });
  }, [bejegyzesek, kereses, szuro]);

  const csoportok = useMemo(() => {
    const helyek = [...new Set(lathato.map((b) => b.hely))];
    return helyek.map((hely) => ({ title: hely, data: lathato.filter((b) => b.hely === hely) }));
  }, [lathato]);

  return { lathato, csoportok };
}
