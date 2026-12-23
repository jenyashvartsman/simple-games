import { StyleSheet, View } from 'react-native';
import Svg, { G, Path, Rect } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

import { wordMixColors } from '../wordMixColors';

/** Letters drawn as paths, so the picture does not depend on a font. */
const letterShapes = {
  F: {
    transform: 'translate(-36.8 43.0) scale(0.0766 -0.0766)',
    path: 'M505 -3 121 13Q116 230 109.5 446.0Q103 662 95.5 876.5Q88 1091 79 1302Q187 1309 293.5 1311.0Q400 1313 496 1313Q614 1312 709.0 1302.5Q804 1293 868 1280Q874 1201 878.0 1117.0Q882 1033 882 974Q843 976 768.5 980.5Q694 985 603.0 989.5Q512 994 423 994Q426 975 428.5 947.0Q431 919 433.5 889.0Q436 859 437 833Q494 833 565.0 828.0Q636 823 698.5 816.5Q761 810 790 804Q790 738 789.0 667.0Q788 596 781 515Q743 519 688.5 524.0Q634 529 575.0 532.0Q516 535 464 535Q472 453 479.5 360.5Q487 268 494.0 175.0Q501 82 505 -3Z',
  },
  O: {
    transform: 'translate(-49.0 39.5) scale(0.0735 -0.0735)',
    path: 'M666 -51Q452 -51 316.5 39.0Q181 129 117.0 284.5Q53 440 53 636Q53 834 126.0 988.5Q199 1143 335.5 1231.5Q472 1320 666 1320Q827 1320 943.0 1268.5Q1059 1217 1133.5 1124.5Q1208 1032 1244.0 908.0Q1280 784 1280 640Q1280 505 1244.5 380.5Q1209 256 1135.0 159.0Q1061 62 944.5 5.5Q828 -51 666 -51ZM671 310Q763 310 826.0 362.0Q889 414 921.5 498.0Q954 582 954 677Q954 747 940.5 810.0Q927 873 896.0 921.5Q865 970 814.0 998.0Q763 1026 688 1026Q607 1026 544.5 974.5Q482 923 446.5 836.0Q411 749 411 644Q411 548 435.0 472.5Q459 397 516.5 353.5Q574 310 671 310Z',
  },
  X: {
    transform: 'translate(-43.3 39.7) scale(0.0723 -0.0723)',
    path: 'M432 640Q382 731 318.0 825.0Q254 919 190.5 1002.0Q127 1085 79.0 1142.5Q31 1200 14 1218Q46 1235 98.0 1254.5Q150 1274 209.0 1292.5Q268 1311 322.0 1325.0Q376 1339 413 1345Q437 1312 469.5 1254.5Q502 1197 535.5 1132.5Q569 1068 596.0 1013.0Q623 958 636 930Q663 977 686.5 1029.0Q710 1081 730.5 1133.5Q751 1186 768.0 1235.0Q785 1284 797 1326Q880 1314 954.0 1293.0Q1028 1272 1085.0 1248.5Q1142 1225 1168 1203Q1147 1153 1104.5 1084.0Q1062 1015 1009.0 939.5Q956 864 905.0 793.5Q854 723 814 670Q853 621 897.5 555.0Q942 489 987.0 417.0Q1032 345 1072.0 277.0Q1112 209 1141.5 155.0Q1171 101 1184 72Q1138 44 1075.0 19.5Q1012 -5 948.5 -22.5Q885 -40 838 -49Q820 4 794.5 65.0Q769 126 732.5 198.0Q696 270 643 356Q618 311 592.5 267.0Q567 223 542.0 183.0Q517 143 495.0 108.0Q473 73 454.5 45.0Q436 17 423.0 -1.0Q410 -19 403 -27Q314 -18 232.5 2.0Q151 22 35 54Q80 110 131.5 181.0Q183 252 236.0 330.0Q289 408 339.5 487.0Q390 566 432 640Z',
  },
} as const;

/** F and O are in their Places, and X is ready to go in the last one. */
export function WordMixPicture() {
  const { place, placeOutline } = wordMixColors;

  return (
    <View style={styles.background}>
      <Svg width="100%" height="100%" viewBox="0 0 770 570">
        <Rect
          x={499}
          y={104}
          width={172}
          height={172}
          rx={38}
          fill={place}
          stroke={placeOutline}
          strokeWidth={8}
          strokeDasharray="22 16"
        />
        <PictureTile letter="F" transform="translate(185 190)" />
        <PictureTile letter="O" transform="translate(385 190)" />
        <PictureTile letter="X" transform="translate(440 420) rotate(-14)" />
        <Path
          d="M560 420C620 410 640 370 625 318M590 345L624 312L662 338"
          fill="none"
          stroke={colors.primary}
          strokeWidth={18}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

type PictureTileProps = {
  letter: keyof typeof letterShapes;
  transform: string;
};

function PictureTile({ letter, transform }: PictureTileProps) {
  const { letterTile, letterTileEdge } = wordMixColors;
  const shape = letterShapes[letter];

  return (
    <G transform={transform}>
      <Rect x={-90} y={-90} width={180} height={180} rx={40} fill={letterTileEdge} />
      <Rect x={-90} y={-90} width={180} height={164} rx={40} fill={letterTile} />
      <Path transform={shape.transform} d={shape.path} fill={colors.ink} />
    </G>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: wordMixColors.background },
});
