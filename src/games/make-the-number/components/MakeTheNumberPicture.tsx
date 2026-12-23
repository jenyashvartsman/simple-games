import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

import { makeTheNumberColors } from '../makeTheNumberColors';

/** Digits drawn as paths, so the picture does not depend on a font. */
const digitShapes = {
  2: {
    transform: 'translate(-26.4 32.6) scale(0.0568 -0.0568)',
    path: 'M874 376Q883 350 889.5 299.5Q896 249 898.5 191.5Q901 134 902.5 88.0Q904 42 903 27L102 -17Q100 -9 92.5 26.5Q85 62 75.5 111.0Q66 160 59.0 211.0Q52 262 50 300Q83 330 126.5 372.5Q170 415 223.5 473.5Q277 532 340 610Q391 671 431.0 725.5Q471 780 500.0 827.5Q529 875 544.5 914.5Q560 954 560 984Q560 1013 542.5 1025.0Q525 1037 502 1037Q461 1037 417.5 1010.5Q374 984 337.5 942.0Q301 900 278 852Q242 870 191.5 902.5Q141 935 95.0 970.0Q49 1005 25 1029Q73 1124 154.5 1199.5Q236 1275 336.5 1319.5Q437 1364 542 1364Q699 1364 789.0 1273.5Q879 1183 879 1027Q879 928 837.0 813.5Q795 699 702 583Q656 525 621.5 483.5Q587 442 562.5 414.0Q538 386 520.5 367.5Q503 349 490 337Q515 340 549.5 344.0Q584 348 624.5 352.5Q665 357 708.0 361.5Q751 366 793.5 369.5Q836 373 874 376Z',
  },
  3: {
    transform: 'translate(-28.2 33.4) scale(0.0586 -0.0586)',
    path: 'M477 -3Q368 -3 282.0 24.5Q196 52 136.0 106.5Q76 161 44 243Q79 268 129.5 294.0Q180 320 233.0 343.5Q286 367 327 381Q348 331 383.0 298.0Q418 265 485 265Q546 265 583.0 293.0Q620 321 620 380Q620 442 578.5 482.0Q537 522 460.5 540.5Q384 559 278 559Q269 587 260.0 653.0Q251 719 251 795Q320 795 387.0 817.5Q454 840 498.5 879.0Q543 918 543 968Q543 1005 521.5 1029.0Q500 1053 456 1053Q414 1053 369.0 1033.5Q324 1014 287.5 988.0Q251 962 235 942Q185 982 139.0 1024.5Q93 1067 62.0 1098.0Q31 1129 26 1135Q48 1164 107.5 1211.5Q167 1259 264.0 1297.0Q361 1335 494 1335Q593 1335 679.0 1296.5Q765 1258 817.5 1184.5Q870 1111 870 1008Q870 950 841.0 894.0Q812 838 762.5 795.5Q713 753 652 734Q730 717 794.5 673.0Q859 629 897.5 560.0Q936 491 936 398Q936 272 872.5 182.0Q809 92 704.5 44.5Q600 -3 477 -3Z',
  },
  5: {
    transform: 'translate(-31.1 33.6) scale(0.0589 -0.0589)',
    path: 'M12 238Q37 276 85.5 321.0Q134 366 182.0 402.5Q230 439 252 452Q276 409 316.5 373.0Q357 337 409.5 315.0Q462 293 524 293Q592 293 641.0 320.5Q690 348 716.0 398.5Q742 449 742 519Q742 563 727.5 604.0Q713 645 680.0 672.0Q647 699 591 699Q553 699 523.5 687.5Q494 676 473.5 657.5Q453 639 441.5 618.0Q430 597 428 577Q400 574 357.0 570.5Q314 567 272 567Q235 567 188.5 568.0Q142 569 123 570Q123 745 113.0 905.5Q103 1066 85 1207Q131 1218 208.5 1232.0Q286 1246 380.0 1261.0Q474 1276 570.0 1290.5Q666 1305 750.0 1316.0Q834 1327 891 1331Q895 1322 908.0 1278.0Q921 1234 933.5 1173.5Q946 1113 946 1053Q892 1052 822.5 1047.0Q753 1042 681.0 1034.0Q609 1026 546.0 1018.5Q483 1011 445 1004Q445 988 445.5 968.0Q446 948 446.5 927.0Q447 906 447.5 886.0Q448 866 448 849Q457 866 477.0 882.5Q497 899 525.5 913.5Q554 928 589.0 936.0Q624 944 662 944Q780 944 865.5 882.0Q951 820 997.5 718.5Q1044 617 1044 499Q1044 349 975.5 236.5Q907 124 788.0 62.0Q669 0 520 0Q431 0 335.0 24.0Q239 48 154.0 100.5Q69 153 12 238Z',
  },
} as const;

/** The 1 of the Target. Its 3 has the same shape as the Number tile. */
const targetOne =
  'M540 290Q572 290 603.0 288.0Q634 286 660.0 282.5Q686 279 704 276Q704 261 703.0 224.5Q702 188 699.5 145.5Q697 103 693.5 65.5Q690 28 687 9Q660 9 597.0 7.5Q534 6 454.0 4.0Q374 2 295.0 -0.5Q216 -3 155.5 -6.0Q95 -9 73 -12Q73 18 73.0 69.0Q73 120 74.0 171.0Q75 222 77 251Q93 255 116.0 259.0Q139 263 164.0 266.5Q189 270 211.0 273.0Q233 276 246 277Q246 302 247.0 351.0Q248 400 250.0 463.5Q252 527 254.0 596.0Q256 665 258.5 729.0Q261 793 263.5 844.5Q266 896 268 923Q257 914 240.0 896.0Q223 878 206.0 858.0Q189 838 174.5 821.5Q160 805 155 797Q122 834 77.0 904.0Q32 974 2 1034Q17 1051 51.5 1084.5Q86 1118 129.0 1160.0Q172 1202 215.5 1242.5Q259 1283 292 1312Q322 1312 368.5 1310.0Q415 1308 461.0 1305.0Q507 1302 535 1297Q538 1277 541.0 1228.5Q544 1180 546.5 1104.5Q549 1029 551.0 930.5Q553 832 553 714Q553 616 550.0 508.5Q547 401 540 290Z';

/** 2 × 5 + an empty Place makes 13, and 3 is ready to go in. */
export function MakeTheNumberPicture() {
  const { place, placeOutline } = makeTheNumberColors;

  return (
    <View style={styles.background}>
      <Svg width="100%" height="100%" viewBox="0 0 770 570">
        <G transform="translate(307.2 173.9) scale(0.0891 -0.0891)">
          <Path d={targetOne} fill={colors.primary} />
          <Path transform="translate(809 0)" d={digitShapes[3].path} fill={colors.primary} />
        </G>
        <PictureTile digit={2} transform="translate(125 290)" />
        <PictureSign x={255} path="M239 274L271 306M271 274L239 306" />
        <PictureTile digit={5} transform="translate(385 290)" />
        <PictureSign x={515} path="M494 290H536M515 269V311" />
        <Rect
          x={579}
          y={224}
          width={132}
          height={132}
          rx={30}
          fill={place}
          stroke={placeOutline}
          strokeWidth={8}
          strokeDasharray="19 14"
        />
        <PictureTile digit={3} transform="translate(495 465) rotate(-12)" />
        <Path
          d="M598 476C653 470 676 436 663 392M630 417L662 386 697 408"
          fill="none"
          stroke={colors.primary}
          strokeWidth={17}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

type PictureTileProps = {
  digit: keyof typeof digitShapes;
  transform: string;
};

function PictureTile({ digit, transform }: PictureTileProps) {
  const { numberTile, numberTileEdge } = makeTheNumberColors;
  const shape = digitShapes[digit];

  return (
    <G transform={transform}>
      <Rect x={-70} y={-70} width={140} height={140} rx={31} fill={numberTileEdge} />
      <Rect x={-70} y={-70} width={140} height={127} rx={31} fill={numberTile} />
      <Path transform={shape.transform} d={shape.path} fill={colors.ink} />
    </G>
  );
}

function PictureSign({ x, path }: { x: number; path: string }) {
  return (
    <>
      <Circle cx={x} cy={290} r={41} fill={makeTheNumberColors.sign} />
      <Path d={path} stroke={colors.ink} strokeWidth={12} strokeLinecap="round" />
    </>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: makeTheNumberColors.background },
});
