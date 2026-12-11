declare module "*?raw" {
  const content: string;
  export default content;
}

declare module "*.html" {
  const content: string;
  export default content;
}

declare module "*.css" {
  const content: Record<string, string>;
  export default content;
}

declare module "@designcodeio/threeui/style.css";
declare module "three128" {
  export const AdditiveBlending: any;
  export const BackSide: any;
  export const DoubleSide: any;
  export const LinearFilter: any;
  export const RepeatWrapping: any;
  export class BoxGeometry { constructor(...args: any[]); [key: string]: any; }
  export class BufferAttribute { constructor(...args: any[]); [key: string]: any; }
  export class BufferGeometry { constructor(...args: any[]); [key: string]: any; }
  export class CanvasTexture { constructor(...args: any[]); [key: string]: any; }
  export class Color { constructor(...args: any[]); [key: string]: any; }
  export class CylinderGeometry { constructor(...args: any[]); [key: string]: any; }
  export class DirectionalLight { constructor(...args: any[]); [key: string]: any; }
  export class AmbientLight { constructor(...args: any[]); [key: string]: any; }
  export class PointLight { constructor(...args: any[]); [key: string]: any; }
  export class FogExp2 { constructor(...args: any[]); [key: string]: any; }
  export class Group { constructor(...args: any[]); [key: string]: any; }
  export class LineBasicMaterial { constructor(...args: any[]); [key: string]: any; }
  export class LineSegments { constructor(...args: any[]); [key: string]: any; }
  export class Mesh { constructor(...args: any[]); [key: string]: any; }
  export class MeshBasicMaterial { constructor(...args: any[]); [key: string]: any; }
  export class MeshLambertMaterial { constructor(...args: any[]); [key: string]: any; }
  export class PerspectiveCamera { constructor(...args: any[]); [key: string]: any; }
  export class PlaneGeometry { constructor(...args: any[]); [key: string]: any; }
  export class Points { constructor(...args: any[]); [key: string]: any; }
  export class PointsMaterial { constructor(...args: any[]); [key: string]: any; }
  export class Scene { constructor(...args: any[]); [key: string]: any; }
  export class Sprite { constructor(...args: any[]); [key: string]: any; }
  export class SpriteMaterial { constructor(...args: any[]); [key: string]: any; }
  export class WebGLRenderer { constructor(...args: any[]); [key: string]: any; }
}
