import { useWindowDimensions } from 'react-native';

/** Returns a function giving a share of the window width, kept between two limits. */
export function useFluidSize() {
  const { width } = useWindowDimensions();
  return (min: number, windowShare: number, max: number) =>
    Math.min(max, Math.max(min, width * windowShare));
}
