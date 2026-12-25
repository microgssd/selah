/**
 * Selah's picture language: every feast, practice and page has a symbol cut out of the
 * same peach sun as the logo. Drawn on a 100 × 100 grid. In each drawing, plain shapes are
 * cut into the sun, class "l" is a cut line and class "h" is sun-coloured detail on top.
 */
export const SYMBOLS = {
  cross: '<path d="M43 9H57L53 42H47ZM47 40H53L57.500 91H42.500Z"/><path d="M16 31 50 36 84 31V45L50 40 16 45Z"/>',
  star: '<path d="M50 13 55 45 80 50 55 55 50 88 45 55 20 50 45 45Z"/><path class="l" d="M34 34 40 40M66 34 60 40M34 66 40 60M66 66 60 60"/>',
  candle: '<path d="M41 48H59V82H41Z"/><path d="M50 15C59 27 60 34 50 42 40 34 41 27 50 15Z"/>',
  wreath: '<path d="M22 42H30V68H22ZM38 38H46V70H38ZM54 38H62V70H54ZM70 42H78V68H70ZM26 22C30 30 31 34 26 39 21 34 22 30 26 22ZM42 18C46 26 47 30 42 35 37 30 38 26 42 18ZM58 18C62 26 63 30 58 35 53 30 54 26 58 18ZM74 22C78 30 79 34 74 39 69 34 70 30 74 22Z"/><path class="l" stroke-width="9" stroke-dasharray="5 9" d="M17 70Q50 86 84 70"/>',
  manger: '<path d="M24 46H76L68 64H32Z"/><path class="l" d="M34 64 26 80M66 64 74 80M30 42 44 34 50 40 60 32 70 42"/>',
  tree: '<path d="M50 16 68 42H59L74 64H55V80H45V64H26L41 42H32Z"/>',
  flame: '<path d="M50 14C71 36 76 50 69 64 65 77 58 84 50 84 42 84 35 77 31 64 27 51 38 46 40 32 47 37 49 43 48 49 55 40 55 27 50 14Z"/>',
  dove: '<path d="M18 43C33 38 42 43 48 51 50 35 60 23 78 18 76 35 74 44 67 52L84 56 67 61C60 74 46 78 32 73L22 81 25 68C33 66 38 62 38 58 31 54 25 50 18 43Z"/>',
  palm: '<path class="l" d="M50 86V24M50 34 34 22M50 34 66 22M50 46 28 34M50 46 72 34M50 58 28 48M50 58 72 48M50 70 34 62M50 70 66 62"/>',
  crown: '<path d="M23 72V35L38 50 50 26 62 50 77 35V72Z"/>',
  thorns: '<circle class="l" cx="50" cy="50" r="22"/><circle class="l" cx="50" cy="50" r="28" stroke-width="3"/><path class="l" d="M50 28 46 16M72 50 85 46M50 72 54 85M28 50 15 54M66 34 78 28M34 34 28 22M66 66 73 78M34 66 22 72" stroke-width="3"/>',
  book: '<path d="M50 35C41 27 30 26 18 28V71C30 69 41 69 50 77 59 69 70 69 82 71V28C70 26 59 27 50 35Z"/><path class="hl" d="M50 36V74"/>',
  bread: '<path d="M20 58C20 39 34 33 50 33 66 33 80 39 80 58 80 67 75 70 68 70H32C25 70 20 67 20 58Z"/><path class="hl" d="M36 42 41 52M50 40V51M64 42 59 52"/>',
  cup: '<path d="M30 24H70C70 46 63 55 53.500 57V70H66V77H34V70H46.500V57C37 55 30 46 30 24Z"/>',
  water: '<path class="l" d="M18 38C28 28 34 28 42 38S58 48 66 38 78 30 84 36M18 54C28 44 34 44 42 54S58 64 66 54 78 46 84 52M22 70C30 62 36 62 42 70S58 80 66 70"/>',
  drop: '<path d="M50 15C65 37 72 48 72 60A22 22 0 0 1 28 60C28 48 35 37 50 15Z"/><path class="hl" d="M39 60A11 11 0 0 0 50 71"/>',
  fish: '<path class="l" d="M16 50C31 27 57 27 84 66M16 50C31 73 57 73 84 34"/><circle cx="33" cy="47" r="3.500"/>',
  key: '<circle class="l" cx="37" cy="38" r="13" stroke-width="7"/><path class="l" d="M47 48 76 77M62 63 71 54M70 71 78 63" stroke-width="7"/>',
  heart: '<path d="M50 80C27 62 20 49 23 37 26 23 43 21 50 37 57 21 74 23 77 37 80 49 73 62 50 80Z"/>',
  rings: '<circle class="l" cx="39" cy="54" r="17"/><circle class="l" cx="61" cy="54" r="17"/><path d="M50 20 56 27 50 34 44 27Z"/>',
  house: '<path d="M20 50 50 22 80 50H72V78H57V59H43V78H28V50Z"/>',
  grain: '<path class="l" d="M50 86V30"/><path d="M50 14C57 22 57 28 50 34 43 28 43 22 50 14ZM48 46C36 46 32 40 32 32 42 32 48 37 48 46ZM52 46C64 46 68 40 68 32 58 32 52 37 52 46ZM48 62C36 62 32 56 32 48 42 48 48 53 48 62ZM52 62C64 62 68 56 68 48 58 48 52 53 52 62Z"/>',
  shamrock: '<circle cx="50" cy="34" r="14"/><circle cx="35" cy="54" r="14"/><circle cx="65" cy="54" r="14"/><path class="l" d="M50 50C50 66 54 76 60 84"/>',
  bell: '<path d="M50 18C35 18 31 32 31 46 31 59 27 63 23 68H77C73 63 69 59 69 46 69 32 65 18 50 18Z"/><circle cx="50" cy="77" r="6"/>',
  moon: '<path d="M60 18A34 34 0 1 0 81 62 28 28 0 0 1 60 18Z"/><path d="M68 28 70.500 35 78 37.500 70.500 40 68 47 65.500 40 58 37.500 65.500 35Z"/>',
  sunrise: '<path d="M27 62A23 23 0 0 1 73 62Z"/><path class="l" d="M16 70H84M50 16V28M24 27 32 35M76 27 68 35"/>',
  noon: '<circle cx="50" cy="50" r="15"/><path class="l" d="M50 16V26M50 74V84M16 50H26M74 50H84M26 26 33 33M67 67 74 74M74 26 67 33M33 67 26 74"/>',
  sunset: '<path d="M27 56A23 23 0 0 1 73 56Z"/><path class="l" d="M16 64H84M28 74H72M50 14V28M44 22 50 28 56 22"/>',
  hands: '<path d="M48 16C39 32 33 44 32 60L22 72 36 86 48 73Z"/><path d="M52 16C61 32 67 44 68 60L78 72 64 86 52 73Z"/>',
  path: '<path d="M38 88C36 70 62 66 60 54 58 44 42 44 44 34 45 26 50 22 52 16H56C56 24 52 28 52 34 52 42 72 44 72 56 72 70 60 74 62 88Z"/>',
  anchor: '<circle class="l" cx="50" cy="25" r="8"/><path class="l" d="M50 33V82M34 43H66M22 58C24 74 36 82 50 82 64 82 76 74 78 58"/>',
  tomb: '<path d="M20 78V52A30 30 0 0 1 80 52V78Z"/><circle class="h" cx="58" cy="60" r="16"/><circle class="l" cx="58" cy="60" r="9" stroke-width="3"/>',
  mountain: '<path d="M14 76 41 28 54 50 63 37 86 76Z"/><path class="hl" d="M34 42 41 49 48 41"/>',
  sword: '<path d="M50 12 56 22V60H44V22ZM30 60H70V67H30ZM46 67H54V86H46Z"/>',
  question: '<path class="l" d="M36 38C36 22 64 22 64 40 64 51 50 50 50 62" stroke-width="8"/><circle cx="50" cy="77" r="5.500"/>',
  music: '<path d="M40 26 74 19V62A10 9 0 1 1 67 54V34L47 38V70A10 9 0 1 1 40 62Z"/>',
  calendar: '<path d="M22 28H78V78H22Z"/><path class="hl" d="M22 42H78"/><path class="l" d="M35 18V32M65 18V32"/><path class="h" d="M33 51H42V60H33ZM58 51H67V60H58ZM45.500 63H54.500V71H45.500Z"/>',
  beads: '<circle class="l" cx="50" cy="40" r="23" stroke-dasharray="0.1 8" stroke-width="7"/><path class="l" d="M50 66V88M42 74H58"/>',
  pen: '<path d="M66 18 82 34 40 76 20 80 24 60Z"/><path class="hl" d="M58 27 73 42"/>',
  clock: '<circle class="l" cx="50" cy="50" r="29" stroke-width="7"/><path class="l" d="M50 33V51L62 58"/>',
  ark: '<path d="M14 54H86C82 71 72 78 60 78H40C28 78 18 71 14 54ZM32 36H68V50H32ZM42 24H58V32H42Z"/>',
  tablets: '<path d="M20 80V38A14 14 0 0 1 48 38V80ZM52 80V38A14 14 0 0 1 80 38V80Z"/><path class="hl" d="M27 46H41M27 56H41M27 66H41M59 46H73M59 56H73M59 66H73"/>',
  globe: '<circle class="l" cx="50" cy="50" r="30"/><path class="l" d="M20 50H80M50 20C34 36 34 64 50 80M50 20C66 36 66 64 50 80" stroke-width="4"/>',
  flower: '<circle cx="50" cy="26" r="10"/><circle cx="66" cy="38" r="10"/><circle cx="60" cy="56" r="10"/><circle cx="40" cy="56" r="10"/><circle cx="34" cy="38" r="10"/><circle class="h" cx="50" cy="43" r="8"/><path class="l" d="M50 64V88"/>',
  scallop: '<path d="M50 78 40 70C24 62 18 48 24 34 34 20 66 20 76 34 82 48 76 62 60 70Z"/><path class="hl" d="M50 70V26M46 70 34 32M54 70 66 32"/>',
  wings: '<path d="M47 78C24 70 14 48 16 22 30 30 42 40 47 54ZM53 78C76 70 86 48 84 22 70 30 58 40 53 54Z"/>',
  letter: '<path d="M16 28H84V74H16Z"/><path class="hl" d="M18 30 50 56 82 30"/>',
  spark: '<path d="M50 14C53 38 62 47 86 50 62 53 53 62 50 86 47 62 38 53 14 50 38 47 47 38 50 14Z"/>',
  brain: '<path d="M22 24H78V66H54L40 82V66H22Z"/><path class="hl" d="M34 38H66M34 51H54"/>',
  steps: '<path d="M18 80V66H36V52H54V38H72V24H84V80Z"/>',
} as const;
export type SymbolId = keyof typeof SYMBOLS;

export default function Symbol({ s = 'cross', size = 48, className = '', plain = false }: { s?: SymbolId; size?: number | string; className?: string; plain?: boolean }) {
  return (
    <svg className={`sym ${plain ? 'plain ' : ''}${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      {!plain && <circle className="disc" cx="50" cy="50" r="50" />}
      <g transform={plain ? undefined : 'translate(50 50) scale(.86) translate(-50 -50)'} dangerouslySetInnerHTML={{ __html: SYMBOLS[s] }} />
    </svg>
  );
}
