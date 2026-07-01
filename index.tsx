import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function easeOutCubic(t: number) { return 1 - Math.pow(1 - t, 3); }

function TextRotationHero(props: HeroComponentProps & Record<string, any>) {
	const { rootRef, reducedMotion,
		prefix = 'Built for', rotators = 'designers.\nfounders.\nstorytellers.\nbuilders.', suffix = '',
		holdDuration = 1800, transitionDuration = 500,
		textColor = '#ffffff', rotatorColor = '#5b8def',
		fontSize = 92, headingFontFamily = 'Inter', headingFontWeight = '700',
		transparentBackground = false, bgColor = '#0a0c14',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '700';
	useHeroReady(props);
	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] }); } catch { /* */ } }, [headingFontFamily]);

	const list = React.useMemo(() => String(rotators || '').split('\n').map((l) => l.trim()).filter(Boolean), [rotators]);
	const slotRef = React.useRef<HTMLSpanElement | null>(null);
	const cur = React.useRef<HTMLSpanElement | null>(null);
	const nxt = React.useRef<HTMLSpanElement | null>(null);
	const keepRef = React.useRef<HTMLSpanElement | null>(null);
	const measureRef = React.useRef<HTMLSpanElement | null>(null);
	const widthCacheRef = React.useRef<Map<string, number>>(new Map());
	const st = React.useRef({ i: 0, phase: 'hold' as 'hold' | 'transit', acc: 0 });

	// Pre-measure all rotator widths so we can smoothly animate the slot
	// width during the flip. Cache by string; invalidate when the list or
	// font sizing changes.
	const ensureWidths = React.useCallback(() => {
		const m = measureRef.current;
		if (!m) return;
		const cache = widthCacheRef.current;
		for (const word of list) {
			if (cache.has(word)) continue;
			m.textContent = word;
			cache.set(word, m.getBoundingClientRect().width);
		}
	}, [list]);

	React.useLayoutEffect(() => {
		widthCacheRef.current = new Map();
		ensureWidths();
		// Park slot at the first word's width.
		const slot = slotRef.current;
		const first = list[0];
		if (slot && first) {
			const w0 = widthCacheRef.current.get(first) ?? 0;
			slot.style.width = `${w0}px`;
		}
	}, [list, ensureWidths, fontSize, headingFontFamily, headingFontWeight]);

	useHeroAnimationFrame(rootRef, ({ delta }) => {
		if (reducedMotion || list.length === 0) return;
		const s = st.current;
		s.acc += delta;
		const cache = widthCacheRef.current;
		const curWord = list[s.i % list.length] ?? '';
		const nxtWord = list[(s.i + 1) % list.length] ?? '';
		const curW = cache.get(curWord) ?? 0;
		const nxtW = cache.get(nxtWord) ?? 0;
		if (s.phase === 'hold') {
			if (cur.current) { cur.current.textContent = curWord; cur.current.style.transform = 'translateY(0)'; cur.current.style.opacity = '1'; }
			if (nxt.current) { nxt.current.textContent = nxtWord; nxt.current.style.transform = 'translateY(100%)'; nxt.current.style.opacity = '0'; }
			if (keepRef.current) keepRef.current.textContent = curWord;
			if (slotRef.current) slotRef.current.style.width = `${curW}px`;
			if (s.acc * 1000 >= holdDuration) { s.phase = 'transit'; s.acc = 0; }
		} else {
			const td = Math.max(80, transitionDuration) / 1000;
			const t = Math.min(1, s.acc / td);
			const e = easeOutCubic(t);
			if (cur.current) { cur.current.style.transform = `translateY(${-e * 100}%)`; cur.current.style.opacity = `${1 - e}`; }
			if (nxt.current) { nxt.current.style.transform = `translateY(${(1 - e) * 100}%)`; nxt.current.style.opacity = `${e}`; }
			// Lerp slot width over the same eased curve so neighbouring
			// prefix/suffix glide rather than snap on word swap.
			if (slotRef.current) slotRef.current.style.width = `${curW + (nxtW - curW) * e}px`;
			if (t >= 1) { s.i = (s.i + 1) % list.length; s.phase = 'hold'; s.acc = 0; }
		}
	});

	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
	const headingStyle: React.CSSProperties = { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(18, fontSize)}px`, color: textColor };

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }} />
			<crazygl-content>
				<crazygl-heading class="crazygl-tr-h" role="heading" aria-level={1} style={headingStyle}>
					<span className="crazygl-tr-prefix">{prefix}</span>
					{prefix ? ' ' : null}
					<span ref={slotRef} className="crazygl-tr-slot" style={{ color: rotatorColor }}>
						<span ref={keepRef} className="crazygl-tr-keep" aria-hidden="true">{list[0] ?? ''}</span>
						<span ref={cur} className="crazygl-tr-cur">{list[0] ?? ''}</span>
						<span ref={nxt} className="crazygl-tr-nxt">{list[1] ?? list[0] ?? ''}</span>
					</span>
					{suffix ? ' ' : null}
					{suffix ? <span className="crazygl-tr-suffix">{suffix}</span> : null}
					<span ref={measureRef} className="crazygl-tr-measure" aria-hidden="true" />
				</crazygl-heading>
			</crazygl-content>
		</>
	);
}

export default function TextRotation(props: any) { return <CrazyGLWrapper hero={TextRotationHero} metadata={metadata as any} {...props} />; }
export { metadata };
