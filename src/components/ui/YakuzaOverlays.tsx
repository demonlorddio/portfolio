'use client';

import YakuzaBackground from '@/components/ui/YakuzaBackground';
import YakuzaHUD from '@/components/ui/YakuzaHUD';
import { useYakuzaStyle } from '@/components/ui/YakuzaHUD';

export default function YakuzaOverlays() {
  const { yakuzaStyle, isBeastMode, switchStyle } = useYakuzaStyle();
  return (
    <>
      <YakuzaBackground activeStyle={yakuzaStyle} />
      <YakuzaHUD style={yakuzaStyle} onSwitch={switchStyle} isBeastMode={isBeastMode} />
    </>
  );
}
