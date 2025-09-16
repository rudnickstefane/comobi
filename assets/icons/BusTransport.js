import * as React from "react";
import Svg, { Circle, G, Path } from "react-native-svg";
const SvgBusTransport = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    xmlSpace="preserve"
    width={800}
    height={800}
    stroke="#000"
    viewBox="0 0 32 32"
    {...props}
  >
    <G
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
    >
      <Path d="M20 25.5h-9.5M24.5 15.5l6 2.08v-.08l-1.36-6.78a3.9 3.9 0 0 0-.46-1.22H24.5zM6.5 9.5h6v6h-6zM12.5 9.5h6v6h-6zM18.5 9.5h6v6h-6zM1.5 15.5h5v-6H3.68M24 28.5H3.5M1.6 28.5h-.1" />
      <Circle cx={24} cy={26} r={2.5} />
      <Circle cx={8} cy={26} r={2.5} />
      <Circle cx={24} cy={26} r={0.5} />
      <Circle cx={8} cy={26} r={0.5} />
      <Path d="M1.6 28.5h-.1M2.5 20.5h-1v2h1M28.5 21.5h2v2h-2z" />
      <Path d="M4 25.5H2.5c-.55 0-1-.45-1-1v-14c0-1.66 1.34-3 3-3h20.72c1.91 0 3.55 1.35 3.92 3.22l1.36 6.78v7c0 .55-.45 1-1 1h-3.05M30.5 30.5h-18" />
    </G>
  </Svg>
);
export default SvgBusTransport;
