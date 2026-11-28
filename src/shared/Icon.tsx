/** Hand-drawn icons (public/assets/icons/*.png). Next to a text label they are decorative (alt="", aria-hidden);
 *  an icon-only button must carry its own aria-label. */
export type IconName = 'answer' | 'back' | 'found' | 'home' | 'mic' | 'next' | 'place' | 'search' | 'undo' | 'view'

export default function Icon({ name, size = 32 }: { name: IconName; size?: number }) {
  return <img className="icon" src={`/assets/icons/${name}.png`} alt="" aria-hidden="true" width={size} style={{ width: size, height: 'auto' }} />
}
