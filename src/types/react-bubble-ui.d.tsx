declare module "react-bubble-ui" {
    import * as React from "react";
  
    export interface BubbleUIOptions {
      size?: number;           // balon boyutu (px)
      minSize?: number;        // minimum balon boyutu
      gutter?: number;         // balonlar arası boşluk
      provideProps?: boolean;  // çocuklara bubble props geçilsin mi
      numCols?: number;        // kolon sayısı
      fringeWidth?: number;    // fringe alan genişliği
      yRadius?: number;        // dikey yarıçap
      xRadius?: number;        // yatay yarıçap
      cornerRadius?: number;   // köşe yuvarlama
      showGuides?: boolean;    // rehber çizgilerini göster
      compact?: boolean;       // sıkıştırılmış görünüm
      gravitation?: number;    // kenara doğru çekim gücü
    }
  
    export interface BubbleUIChildProps {
      bubbleSize: number;
      distanceToCenter: number;
      maxSize: number;
      minSize: number;
    }
  
    export interface BubbleUIProps {
      options: BubbleUIOptions;
      className?: string;
      style?: React.CSSProperties;
      children: React.ReactNode;
    }
  
    export default class BubbleUI extends React.Component<BubbleUIProps> {}
  }