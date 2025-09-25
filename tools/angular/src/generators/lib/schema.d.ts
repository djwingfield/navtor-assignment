export interface LibGeneratorSchema {
  scope: string;
  name: string;
  type: 'feature' | 'ui' | 'data' | 'util';
}
